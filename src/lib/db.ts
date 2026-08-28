import fs from 'fs';
import path from 'path';
import { Topic, TopicCategory, Note, InterviewQuestion, ImageAsset } from '@/types';
import { INITIAL_TOPICS, INITIAL_NOTES, INITIAL_QUESTIONS, INITIAL_DIAGRAMS } from './seed-data';
import { connectToDatabase } from './mongodb';
import { TopicModel } from '@/models/Topic';
import { NoteModel } from '@/models/Note';
import { QuestionModel } from '@/models/Question';
import { ImageAssetModel } from '@/models/ImageAsset';

interface DatabaseSchema {
  topics: Topic[];
  notes: Note[];
  questions: InterviewQuestion[];
  images: ImageAsset[];
}

const DATA_DIR = path.join(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'devnotes.json');

// JSON file fallback helper
function ensureDataFile(): DatabaseSchema {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }

    if (!fs.existsSync(DATA_FILE)) {
      const initialData: DatabaseSchema = {
        topics: INITIAL_TOPICS,
        notes: INITIAL_NOTES,
        questions: INITIAL_QUESTIONS,
        images: INITIAL_DIAGRAMS,
      };
      fs.writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2), 'utf-8');
      return initialData;
    }

    const fileContent = fs.readFileSync(DATA_FILE, 'utf-8');
    const parsed = JSON.parse(fileContent);
    return {
      topics: parsed.topics || INITIAL_TOPICS,
      notes: parsed.notes || INITIAL_NOTES,
      questions: parsed.questions || INITIAL_QUESTIONS,
      images: parsed.images || INITIAL_DIAGRAMS,
    };
  } catch (error) {
    console.error('Data file read error, returning default seeds:', error);
    return {
      topics: INITIAL_TOPICS,
      notes: INITIAL_NOTES,
      questions: INITIAL_QUESTIONS,
      images: INITIAL_DIAGRAMS,
    };
  }
}

function writeDataFile(data: DatabaseSchema): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error writing to data file:', error);
  }
}

export class DevNotesDB {
  private static seedPromise: Promise<void> | null = null;

  private static async isMongoConfigured(): Promise<boolean> {
    if (!process.env.MONGODB_URI) return false;
    try {
      const conn = await connectToDatabase();
      if (conn) {
        if (!this.seedPromise) {
          this.seedPromise = (async () => {
            const topicCount = await TopicModel.countDocuments();
            if (topicCount === 0) {
              console.log('🌱 Seeding MongoDB database with initial data...');
              await TopicModel.insertMany(INITIAL_TOPICS);
              await NoteModel.insertMany(INITIAL_NOTES);
              await QuestionModel.insertMany(INITIAL_QUESTIONS);
              await ImageAssetModel.insertMany(INITIAL_DIAGRAMS);
              console.log('✅ MongoDB database seeded successfully!');
            }
          })().catch((err) => console.error('Error seeding database:', err));
        }
        await this.seedPromise;
        return true;
      }
      return false;
    } catch (err) {
      console.warn('MongoDB connection failed, falling back to local JSON file:', err);
      return false;
    }
  }

  // Topics API
  static async getTopics(): Promise<Topic[]> {
    if (await this.isMongoConfigured()) {
      const topics = await TopicModel.find({}).lean();
      const notes = await NoteModel.find({ status: 'published' }).select('topicSlug').lean();
      const questions = await QuestionModel.find({ status: 'published' }).select('topicSlug').lean();

      return topics.map((t) => {
        const noteCount = notes.filter((n) => n.topicSlug === t.slug).length;
        const questionCount = questions.filter((q) => q.topicSlug === t.slug).length;
        return {
          id: t.id,
          name: t.name,
          slug: t.slug,
          icon: t.icon,
          description: t.description,
          category: t.category,
          color: t.color,
          noteCount,
          questionCount,
        };
      });
    }

    const db = ensureDataFile();
    return db.topics.map((topic) => {
      const noteCount = db.notes.filter((n) => n.topicSlug === topic.slug && n.status === 'published').length;
      const questionCount = db.questions.filter((q) => q.topicSlug === topic.slug && q.status === 'published').length;
      return {
        ...topic,
        noteCount,
        questionCount,
      };
    });
  }

  static async getTopicBySlug(slug: string): Promise<Topic | null> {
    const topics = await this.getTopics();
    return topics.find((t) => t.slug === slug) || null;
  }

  static async createTopic(topic: Omit<Topic, 'id'>): Promise<Topic> {
    const newId = `topic-${Date.now()}`;
    const safeTopic = {
      name: topic.name || 'Untitled Topic',
      slug: topic.slug || (topic.name ? topic.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') : newId),
      icon: topic.icon?.trim() || 'Folder',
      description: topic.description?.trim() || `${topic.name || 'Topic'} notes and resources`,
      category: (topic.category?.trim() || 'General') as TopicCategory,
      color: topic.color?.trim() || '#3b82f6',
    };

    if (await this.isMongoConfigured()) {
      const doc = await TopicModel.create({ ...safeTopic, id: newId });
      const obj = doc.toObject();
      return {
        id: obj.id,
        name: obj.name,
        slug: obj.slug,
        icon: obj.icon,
        description: obj.description,
        category: obj.category as TopicCategory,
        color: obj.color,
      };
    }

    const db = ensureDataFile();
    const newTopic: Topic = {
      ...safeTopic,
      id: newId,
    };
    db.topics.push(newTopic);
    writeDataFile(db);
    return newTopic;
  }

  static async deleteTopic(id: string): Promise<boolean> {
    if (await this.isMongoConfigured()) {
      const res = await TopicModel.deleteOne({ $or: [{ id }, { slug: id }] });
      return res.deletedCount > 0;
    }

    const db = ensureDataFile();
    const initialLen = db.topics.length;
    db.topics = db.topics.filter((t) => t.id !== id && t.slug !== id);
    if (db.topics.length !== initialLen) {
      writeDataFile(db);
      return true;
    }
    return false;
  }

  // Notes API
  static async getNotes(filters?: { topicSlug?: string; status?: 'published' | 'draft' | 'all'; search?: string; sortOrder?: 'asc' | 'desc' }): Promise<Note[]> {
    const sortDir = filters?.sortOrder === 'asc' ? 1 : -1;

    if (await this.isMongoConfigured()) {
      const query: any = {};
      if (filters?.topicSlug) query.topicSlug = filters.topicSlug;
      if (filters?.status && filters.status !== 'all') query.status = filters.status;
      if (filters?.search) {
        const regex = new RegExp(filters.search, 'i');
        query.$or = [{ title: regex }, { excerpt: regex }, { content: regex }, { tags: regex }];
      }

      const docs = await NoteModel.find(query).sort({ createdAt: sortDir, updatedAt: sortDir }).lean();
      return docs.map((doc) => ({
        id: doc.id,
        title: doc.title,
        slug: doc.slug,
        topicSlug: doc.topicSlug,
        subcategorySlug: doc.subcategorySlug || 'general',
        excerpt: doc.excerpt || '',
        content: doc.content || '',
        tags: doc.tags || [],
        status: doc.status as 'published' | 'draft',
        readTimeMinutes: doc.readTimeMinutes || 1,
        author: doc.author,
        featuredImage: doc.featuredImage || '',
        isPopular: doc.isPopular || false,
        viewCount: doc.viewCount || 0,
        createdAt: doc.createdAt,
        updatedAt: doc.updatedAt,
      }));
    }

    const db = ensureDataFile();
    let notes = [...db.notes];

    if (filters?.topicSlug) {
      notes = notes.filter((n) => n.topicSlug === filters.topicSlug);
    }

    if (filters?.status && filters.status !== 'all') {
      notes = notes.filter((n) => n.status === filters.status);
    }

    if (filters?.sortOrder === 'asc') {
      notes.sort((a, b) => (a.createdAt || '').localeCompare(b.createdAt || ''));
    }

    if (filters?.search) {
      const qStr = filters.search.toLowerCase();
      notes = notes.filter(
        (n) =>
          n.title.toLowerCase().includes(qStr) ||
          n.excerpt.toLowerCase().includes(qStr) ||
          n.content.toLowerCase().includes(qStr) ||
          n.tags.some((t) => t.toLowerCase().includes(qStr))
      );
    }

    return notes.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
  }

  static async getNoteBySlug(topicSlug: string, noteSlug: string): Promise<Note | null> {
    if (await this.isMongoConfigured()) {
      const doc = await NoteModel.findOne({ topicSlug, slug: noteSlug }).lean();
      if (!doc) return null;
      return {
        id: doc.id,
        title: doc.title,
        slug: doc.slug,
        topicSlug: doc.topicSlug,
        subcategorySlug: doc.subcategorySlug || 'general',
        excerpt: doc.excerpt || '',
        content: doc.content || '',
        tags: doc.tags || [],
        status: doc.status as 'published' | 'draft',
        readTimeMinutes: doc.readTimeMinutes || 1,
        author: doc.author,
        featuredImage: doc.featuredImage || '',
        isPopular: doc.isPopular || false,
        viewCount: doc.viewCount || 0,
        createdAt: doc.createdAt,
        updatedAt: doc.updatedAt,
      };
    }

    const db = ensureDataFile();
    return db.notes.find((n) => n.topicSlug === topicSlug && n.slug === noteSlug) || null;
  }

  static async getNoteById(id: string): Promise<Note | null> {
    if (await this.isMongoConfigured()) {
      const doc = await NoteModel.findOne({ id }).lean();
      if (!doc) return null;
      return {
        id: doc.id,
        title: doc.title,
        slug: doc.slug,
        topicSlug: doc.topicSlug,
        subcategorySlug: doc.subcategorySlug || 'general',
        excerpt: doc.excerpt || '',
        content: doc.content || '',
        tags: doc.tags || [],
        status: doc.status as 'published' | 'draft',
        readTimeMinutes: doc.readTimeMinutes || 1,
        author: doc.author,
        featuredImage: doc.featuredImage || '',
        isPopular: doc.isPopular || false,
        viewCount: doc.viewCount || 0,
        createdAt: doc.createdAt,
        updatedAt: doc.updatedAt,
      };
    }

    const db = ensureDataFile();
    return db.notes.find((n) => n.id === id) || null;
  }

  static async createNote(noteData: Partial<Note>): Promise<Note> {
    const now = new Date().toISOString();
    const slug =
      noteData.slug ||
      noteData.title?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') ||
      `note-${Date.now()}`;
    const newId = `note-${Date.now()}`;

    const newNote: Note = {
      id: newId,
      title: noteData.title || 'Untitled Note',
      slug,
      topicSlug: noteData.topicSlug || 'javascript',
      subcategorySlug: noteData.subcategorySlug || 'general',
      excerpt: noteData.excerpt || '',
      content: noteData.content || '',
      tags: noteData.tags || [],
      status: noteData.status || 'published',
      readTimeMinutes: noteData.readTimeMinutes || Math.max(1, Math.ceil((noteData.content || '').split(/\s+/).length / 200)),
      author: noteData.author || {
        name: 'Bhakti Agrawal',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
        role: 'Full-Stack Developer',
      },
      featuredImage: noteData.featuredImage || '',
      isPopular: noteData.isPopular || false,
      viewCount: 0,
      createdAt: now,
      updatedAt: now,
    };

    if (await this.isMongoConfigured()) {
      await NoteModel.create(newNote);
      return newNote;
    }

    const db = ensureDataFile();
    db.notes.push(newNote);
    writeDataFile(db);
    return newNote;
  }

  static async updateNote(id: string, updates: Partial<Note>): Promise<Note | null> {
    const now = new Date().toISOString();

    if (await this.isMongoConfigured()) {
      const doc = await NoteModel.findOneAndUpdate({ id }, { ...updates, updatedAt: now }, { new: true }).lean();
      if (!doc) return null;
      return {
        id: doc.id,
        title: doc.title,
        slug: doc.slug,
        topicSlug: doc.topicSlug,
        subcategorySlug: doc.subcategorySlug || 'general',
        excerpt: doc.excerpt || '',
        content: doc.content || '',
        tags: doc.tags || [],
        status: doc.status as 'published' | 'draft',
        readTimeMinutes: doc.readTimeMinutes || 1,
        author: doc.author,
        featuredImage: doc.featuredImage || '',
        isPopular: doc.isPopular || false,
        viewCount: doc.viewCount || 0,
        createdAt: doc.createdAt,
        updatedAt: doc.updatedAt,
      };
    }

    const db = ensureDataFile();
    const index = db.notes.findIndex((n) => n.id === id);
    if (index === -1) return null;

    const existing = db.notes[index];
    const updatedNote: Note = {
      ...existing,
      ...updates,
      updatedAt: now,
    };

    db.notes[index] = updatedNote;
    writeDataFile(db);
    return updatedNote;
  }

  static async deleteNote(id: string): Promise<boolean> {
    if (await this.isMongoConfigured()) {
      const res = await NoteModel.deleteOne({ id });
      return res.deletedCount > 0;
    }

    const db = ensureDataFile();
    const initialLen = db.notes.length;
    db.notes = db.notes.filter((n) => n.id !== id);
    writeDataFile(db);
    return db.notes.length < initialLen;
  }

  // Interview Questions API
  static async getQuestions(filters?: { topicSlug?: string; difficulty?: string; status?: string; search?: string }): Promise<InterviewQuestion[]> {
    if (await this.isMongoConfigured()) {
      const query: any = {};
      if (filters?.topicSlug && filters.topicSlug !== 'all') query.topicSlug = filters.topicSlug;
      if (filters?.difficulty && filters.difficulty !== 'all') query.difficulty = new RegExp(`^${filters.difficulty}$`, 'i');
      if (filters?.status && filters.status !== 'all') query.status = filters.status;
      if (filters?.search) {
        const regex = new RegExp(filters.search, 'i');
        query.$or = [{ question: regex }, { answer: regex }, { tags: regex }];
      }

      const docs = await QuestionModel.find(query).lean();
      return docs.map((q) => ({
        id: q.id,
        question: q.question,
        topicSlug: q.topicSlug,
        difficulty: q.difficulty as 'Easy' | 'Medium' | 'Hard',
        answer: q.answer || '',
        explanation: q.explanation || '',
        codeExample: q.codeExample || '',
        tags: q.tags || [],
        status: q.status as 'published' | 'draft',
        createdAt: q.createdAt,
        updatedAt: q.updatedAt,
      }));
    }

    const db = ensureDataFile();
    let questions = db.questions;

    if (filters?.topicSlug && filters.topicSlug !== 'all') {
      questions = questions.filter((q) => q.topicSlug === filters.topicSlug);
    }

    if (filters?.difficulty && filters.difficulty !== 'all') {
      questions = questions.filter((q) => q.difficulty.toLowerCase() === filters.difficulty?.toLowerCase());
    }

    if (filters?.status && filters.status !== 'all') {
      questions = questions.filter((q) => q.status === filters.status);
    }

    if (filters?.search) {
      const qStr = filters.search.toLowerCase();
      questions = questions.filter(
        (q) =>
          q.question.toLowerCase().includes(qStr) ||
          q.answer.toLowerCase().includes(qStr) ||
          q.tags.some((t) => t.toLowerCase().includes(qStr))
      );
    }

    return questions;
  }

  static async createQuestion(qData: Partial<InterviewQuestion>): Promise<InterviewQuestion> {
    const now = new Date().toISOString();
    const newId = `q-${Date.now()}`;

    const newQuestion: InterviewQuestion = {
      id: newId,
      question: qData.question || 'New Interview Question',
      topicSlug: qData.topicSlug || 'react',
      difficulty: qData.difficulty || 'Medium',
      answer: qData.answer || '',
      explanation: qData.explanation || '',
      codeExample: qData.codeExample || '',
      tags: qData.tags || [],
      status: qData.status || 'published',
      createdAt: now,
      updatedAt: now,
    };

    if (await this.isMongoConfigured()) {
      await QuestionModel.create(newQuestion);
      return newQuestion;
    }

    const db = ensureDataFile();
    db.questions.push(newQuestion);
    writeDataFile(db);
    return newQuestion;
  }

  static async updateQuestion(id: string, updates: Partial<InterviewQuestion>): Promise<InterviewQuestion | null> {
    const now = new Date().toISOString();

    if (await this.isMongoConfigured()) {
      const doc = await QuestionModel.findOneAndUpdate({ id }, { ...updates, updatedAt: now }, { new: true }).lean();
      if (!doc) return null;
      return {
        id: doc.id,
        question: doc.question,
        topicSlug: doc.topicSlug,
        difficulty: doc.difficulty as 'Easy' | 'Medium' | 'Hard',
        answer: doc.answer || '',
        explanation: doc.explanation || '',
        codeExample: doc.codeExample || '',
        tags: doc.tags || [],
        status: doc.status as 'published' | 'draft',
        createdAt: doc.createdAt,
        updatedAt: doc.updatedAt,
      };
    }

    const db = ensureDataFile();
    const index = db.questions.findIndex((q) => q.id === id);
    if (index === -1) return null;

    const updated: InterviewQuestion = {
      ...db.questions[index],
      ...updates,
      updatedAt: now,
    };

    db.questions[index] = updated;
    writeDataFile(db);
    return updated;
  }

  static async deleteQuestion(id: string): Promise<boolean> {
    if (await this.isMongoConfigured()) {
      const res = await QuestionModel.deleteOne({ id });
      return res.deletedCount > 0;
    }

    const db = ensureDataFile();
    const initialLen = db.questions.length;
    db.questions = db.questions.filter((q) => q.id !== id);
    writeDataFile(db);
    return db.questions.length < initialLen;
  }

  // Images & Diagrams API
  static async getImages(): Promise<ImageAsset[]> {
    if (await this.isMongoConfigured()) {
      const docs = await ImageAssetModel.find({}).sort({ uploadedAt: -1 }).lean();
      return docs.map((img) => ({
        id: img.id,
        title: img.title,
        url: img.url,
        alt: img.alt || '',
        category: img.category || 'General',
        uploadedAt: img.uploadedAt,
      }));
    }

    const db = ensureDataFile();
    return db.images;
  }

  static async createImage(imgData: Omit<ImageAsset, 'id' | 'uploadedAt'>): Promise<ImageAsset> {
    const newId = `img-${Date.now()}`;
    const uploadedAt = new Date().toISOString().split('T')[0];

    const newImg: ImageAsset = {
      ...imgData,
      id: newId,
      uploadedAt,
    };

    if (await this.isMongoConfigured()) {
      await ImageAssetModel.create(newImg);
      return newImg;
    }

    const db = ensureDataFile();
    db.images.unshift(newImg);
    writeDataFile(db);
    return newImg;
  }

  static async deleteImage(id: string): Promise<boolean> {
    if (await this.isMongoConfigured()) {
      const res = await ImageAssetModel.deleteOne({ id });
      return res.deletedCount > 0;
    }

    const db = ensureDataFile();
    db.images = db.images.filter((i) => i.id !== id);
    writeDataFile(db);
    return true;
  }

  // Database Reset / Re-seed
  static async resetToSeedData(): Promise<void> {
    if (await this.isMongoConfigured()) {
      await TopicModel.deleteMany({});
      await NoteModel.deleteMany({});
      await QuestionModel.deleteMany({});
      await ImageAssetModel.deleteMany({});

      await TopicModel.insertMany(INITIAL_TOPICS);
      await NoteModel.insertMany(INITIAL_NOTES);
      await QuestionModel.insertMany(INITIAL_QUESTIONS);
      await ImageAssetModel.insertMany(INITIAL_DIAGRAMS);
      return;
    }

    const seed: DatabaseSchema = {
      topics: INITIAL_TOPICS,
      notes: INITIAL_NOTES,
      questions: INITIAL_QUESTIONS,
      images: INITIAL_DIAGRAMS,
    };
    writeDataFile(seed);
  }
}
