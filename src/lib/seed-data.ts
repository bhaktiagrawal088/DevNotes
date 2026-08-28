import { Topic, Note, InterviewQuestion, ImageAsset } from '@/types';

export const INITIAL_TOPICS: Topic[] = [
  {
    id: 'topic-1',
    name: 'React.js',
    slug: 'react',
    icon: 'Atom',
    description: 'Modern UI library for building scalable interactive web interfaces, hooks, state, and reconciliation.',
    category: 'Frontend',
    color: '#00d8ff'
  },
  {
    id: 'topic-2',
    name: 'Next.js',
    slug: 'nextjs',
    icon: 'Layers',
    description: 'The React framework for production with App Router, SSR, SSG, Server Components, and Server Actions.',
    category: 'Frontend',
    color: '#ffffff'
  },
  {
    id: 'topic-3',
    name: 'JavaScript',
    slug: 'javascript',
    icon: 'FileCode',
    description: 'Deep dive into execution context, event loop, promises, prototypes, and asynchronous JS engine internals.',
    category: 'Frontend',
    color: '#f7df1e'
  },
  {
    id: 'topic-4',
    name: 'TypeScript',
    slug: 'typescript',
    icon: 'Code2',
    description: 'Static typing system, generics, conditional types, utility types, and enterprise architecture patterns.',
    category: 'Frontend',
    color: '#3178c6'
  },
  {
    id: 'topic-5',
    name: 'Docker',
    slug: 'docker',
    icon: 'Container',
    description: 'Containerization, Dockerfile optimizations, multi-stage builds, networking, volumes, and Compose.',
    category: 'DevOps & Cloud',
    color: '#2496ed'
  },
  {
    id: 'topic-6',
    name: 'Redis',
    slug: 'redis',
    icon: 'Database',
    description: 'In-memory key-value data store, caching strategies, eviction policies, pub/sub, and persistent data structures.',
    category: 'Backend',
    color: '#dc382d'
  },
  {
    id: 'topic-7',
    name: 'System Design',
    slug: 'system-design',
    icon: 'Network',
    description: 'Scalable system architectures, load balancing, rate limiting, microservices, consistency, and partitioning.',
    category: 'System Architecture',
    color: '#a855f7'
  },
  {
    id: 'topic-8',
    name: 'Node.js',
    slug: 'nodejs',
    icon: 'Server',
    description: 'Asynchronous event-driven JavaScript runtime, libuv event loop, streams, clusters, and worker threads.',
    category: 'Backend',
    color: '#539e43'
  },
  {
    id: 'topic-9',
    name: 'Express.js',
    slug: 'express',
    icon: 'Cpu',
    description: 'Minimalist web application framework for Node.js, middleware pipelines, routing, and REST API design.',
    category: 'Backend',
    color: '#64748b'
  },
  {
    id: 'topic-10',
    name: 'MongoDB',
    slug: 'mongodb',
    icon: 'HardDrive',
    description: 'NoSQL document database, aggregation framework, indexing, replica sets, and sharding architecture.',
    category: 'Databases',
    color: '#47a248'
  },
  {
    id: 'topic-11',
    name: 'SQL & RDBMS',
    slug: 'sql',
    icon: 'Table',
    description: 'Relational database management, ACID transactions, complex queries, indexing strategies, and normalization.',
    category: 'Databases',
    color: '#336791'
  },
  {
    id: 'topic-12',
    name: 'AWS Cloud',
    slug: 'aws',
    icon: 'Cloud',
    description: 'Cloud infrastructure services including EC2, S3, ECS, Lambda, CloudFront, IAM, and VPC networking.',
    category: 'DevOps & Cloud',
    color: '#ff9900'
  },
  {
    id: 'topic-13',
    name: 'DSA & Algorithms',
    slug: 'dsa',
    icon: 'Binary',
    description: 'Data structures, Big-O analysis, sliding window, two pointers, graphs BFS/DFS, dynamic programming patterns.',
    category: 'CS Fundamentals',
    color: '#ec4899'
  },
  {
    id: 'topic-14',
    name: 'Git & GitHub',
    slug: 'git',
    icon: 'GitBranch',
    description: 'Distributed version control, branching strategies, rebasing, bisect, cherry-picking, and CI/CD pipelines.',
    category: 'DevOps & Cloud',
    color: '#f05032'
  },
  {
    id: 'topic-15',
    name: 'Backend Architecture',
    slug: 'backend',
    icon: 'Workflow',
    description: 'API design guidelines, authentication mechanisms (JWT, OAuth2), rate limiting, security, and messaging queues.',
    category: 'Backend',
    color: '#10b981'
  },
  {
    id: 'topic-16',
    name: 'Frontend Performance',
    slug: 'frontend',
    icon: 'Layout',
    description: 'Web Vitals optimization, DOM reconciliation, lazy loading, memory leak prevention, and modern CSS.',
    category: 'Frontend',
    color: '#06b6d4'
  }
];

export const INITIAL_DIAGRAMS: ImageAsset[] = [
  {
    id: 'diag-docker-arch',
    title: 'Docker Architecture Overview',
    url: '/diagrams/docker-architecture.svg',
    alt: 'Diagram showing Docker Client, Docker Host with Containers & Images, and Docker Registry',
    category: 'Docker',
    uploadedAt: '2026-05-10'
  },
  {
    id: 'diag-redis-cache',
    title: 'Redis Caching Pattern Flow',
    url: '/diagrams/redis-caching-flow.svg',
    alt: 'Flow chart depicting Cache-Aside pattern with Redis and SQL Database',
    category: 'Redis',
    uploadedAt: '2026-05-12'
  },
  {
    id: 'diag-next-lifecycle',
    title: 'Next.js App Router Request Lifecycle',
    url: '/diagrams/nextjs-request-lifecycle.svg',
    alt: 'Request lifecycle flow from Client through Edge Middleware, React Server Components to Client Hydration',
    category: 'Next.js',
    uploadedAt: '2026-05-14'
  },
  {
    id: 'diag-system-design',
    title: 'High Availability Scalable System Architecture',
    url: '/diagrams/system-design-architecture.svg',
    alt: 'Scalable web architecture diagram with Route 53, ALB, API Gateway, Microservices, Redis Cache and Primary/Replica DB',
    category: 'System Design',
    uploadedAt: '2026-05-15'
  }
];

export const INITIAL_NOTES: Note[] = [
  {
    id: 'note-docker-basics',
    title: 'What is Docker? Fundamentals, Containerization & Architecture',
    slug: 'docker-basics',
    topicSlug: 'docker',
    subcategorySlug: 'basics',
    excerpt: 'Comprehensive guide to containerization, Docker Engine architecture, images, containers, and why containers revolutionize software deployment.',
    status: 'published',
    readTimeMinutes: 6,
    isPopular: true,
    viewCount: 1420,
    author: {
      name: 'Bhakti Agrawal',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
      role: 'Full-Stack & Systems Architect'
    },
    tags: ['docker', 'devops', 'containers', 'virtualization', 'architecture'],
    createdAt: '2026-05-10T10:00:00Z',
    updatedAt: '2026-05-12T14:30:00Z',
    content: `
# What is Docker?

**Docker** is an open-source platform that enables developers to automate the deployment, scaling, and management of applications inside lightweight, isolated environments called **containers**.

Unlike traditional Virtual Machines (VMs) that require a full guest operating system, Docker containers share the host operating system kernel while isolating application dependencies.

> [!NOTE]
> **Key Takeaway**: Containers package software together with all code, runtime environment, system tools, and libraries needed to guarantee it runs identically in development, staging, and production environments.

---

## Why Docker? (Virtual Machines vs Containers)

| Feature | Virtual Machines (VMs) | Docker Containers |
| :--- | :--- | :--- |
| **OS Footprint** | Heavy (Includes Full Guest OS ~Gigas) | Lightweight (Shares Host Kernel ~MBs) |
| **Boot Speed** | Slow (Minutes) | Instant (Milliseconds) |
| **Performance** | Overhead from Hypervisor layer | Near-native bare metal speed |
| **Density** | Runs fewer instances per host | High density (Hundreds per host) |

---

## Docker Engine Core Architecture

Docker uses a **client-server architecture**. The Docker client talks to the Docker daemon (\`dockerd\`), which does the heavy lifting of building, running, and distributing your Docker containers.

![Docker Architecture Diagram](/diagrams/docker-architecture.svg)

### Key Architectural Components

1. **Docker Daemon (\`dockerd\`)**: The background process managing Docker objects such as images, containers, networks, and volumes.
2. **Docker Client (\`docker\` CLI)**: The primary command-line tool developers use to interact with Docker.
3. **Docker Images**: Read-only templates containing application source code and runtime instructions.
4. **Docker Containers**: Runnable instances of a Docker image.
5. **Docker Registry**: Storage repository for Docker images (e.g., Docker Hub, AWS ECR).

---

## Practical Hands-On Example

Here is how you define a minimal Node.js application environment using a \`Dockerfile\`:

\`\`\`dockerfile
# Step 1: Use an official lightweight Node.js base image
FROM node:20-alpine AS base

# Step 2: Set working directory inside container
WORKDIR /app

# Step 3: Copy package dependencies
COPY package*.json ./

# Step 4: Install production dependencies
RUN npm ci --only=production

# Step 5: Copy application code
COPY . .

# Step 6: Expose application port
EXPOSE 3000

# Step 7: Define start command
CMD ["npm", "start"]
\`\`\`

### Common Docker Commands Cheatsheet

\`\`\`bash
# Build a Docker image from current directory Dockerfile
docker build -t devnotes-app:1.0 .

# Run container in detached mode (-d) mapping port 3000
docker run -d -p 3000:3000 --name devnotes-container devnotes-app:1.0

# List all actively running containers
docker ps

# Inspect logs of a container
docker logs -f devnotes-container

# Execute interactive shell inside running container
docker exec -it devnotes-container sh
\`\`\`

---

## Summary & Best Practices

- Always use minimal base images like **Alpine** to reduce attack surface and build sizes.
- Utilize **Multi-stage builds** to isolate build tools from final production artifacts.
- Never store secrets or API keys inside Docker images—pass them dynamically using environment variables or Docker Secrets.
`
  },
  {
    id: 'note-redis-caching',
    title: 'Redis In-Memory Architecture & Advanced Caching Strategies',
    slug: 'redis-caching',
    topicSlug: 'redis',
    subcategorySlug: 'caching',
    excerpt: 'Master Redis data structures, Cache-Aside pattern, Cache Eviction Policies (LRU, LFU), and TTL to design high-throughput low-latency applications.',
    status: 'published',
    readTimeMinutes: 8,
    isPopular: true,
    viewCount: 1890,
    author: {
      name: 'Bhakti Agrawal',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
      role: 'Full-Stack & Systems Architect'
    },
    tags: ['redis', 'caching', 'system-design', 'backend', 'performance'],
    createdAt: '2026-05-12T09:00:00Z',
    updatedAt: '2026-05-14T11:20:00Z',
    content: `
# Redis In-Memory Architecture & Caching Strategies

**Redis** (Remote Dictionary Server) is an ultra-fast, in-memory data structure store used as a database, cache, streaming engine, and message broker. Because Redis stores all data in primary memory (RAM), read and write ops operate in **sub-millisecond latency**.

---

## Redis Caching Architecture Flow

The standard production caching pattern is **Cache-Aside (Lazy Loading)**. 

When a user requests data, the application checks Redis first. If found (**Cache Hit**), data is returned instantly. If missing (**Cache Miss**), data is fetched from the primary relational database, cached in Redis with a TTL (Time To Live), and returned.

![Redis Caching Flow](/diagrams/redis-caching-flow.svg)

---

## Core Redis Data Structures

Redis is not just a plain key-value store. It supports rich native data structures:

1. **Strings**: Binary-safe strings, integers, counters (\`INCRBY\`).
2. **Hashes**: Maps between string fields and string values (\`HSET\`, \`HGETALL\`). Perfect for user profile objects.
3. **Lists**: Collections of string elements ordered by insertion (\`LPUSH\`, \`RPOP\`). Ideal for queues.
4. **Sets**: Unordered collections of unique strings (\`SADD\`, \`SINTER\`).
5. **Sorted Sets (ZSets)**: Unique elements ordered by floating-point scores. Essential for leaderboards and rate limiters.

---

## Production Node.js & Redis Code Example

Here is a resilient implementation of the Cache-Aside pattern using Redis in Node.js:

\`\`\`javascript
const Redis = require('ioredis');
const redis = new Redis({
  host: process.env.REDIS_HOST || '127.0.0.1',
  port: 6379,
  maxRetriesPerRequest: 3,
});

async function getNoteById(noteId) {
  const cacheKey = \`note:\${noteId}\`;

  try {
    // 1. Check Redis Cache
    const cachedData = await redis.get(cacheKey);
    if (cachedData) {
      console.log('⚡ [CACHE HIT] Returning data from Redis');
      return JSON.parse(cachedData);
    }

    console.log('🐢 [CACHE MISS] Fetching from SQL database...');
    // 2. Fetch from Database
    const note = await db.query('SELECT * FROM notes WHERE id = $1', [noteId]);

    if (note.rows.length > 0) {
      const noteData = note.rows[0];
      // 3. Save to Redis with 1 Hour Expiration (3600s)
      await redis.set(cacheKey, JSON.stringify(noteData), 'EX', 3600);
      return noteData;
    }

    return null;
  } catch (error) {
    console.error('Redis error, falling back gracefully to DB:', error);
    // Graceful degradation: Fall back to DB query directly if Redis fails
    const fallbackNote = await db.query('SELECT * FROM notes WHERE id = $1', [noteId]);
    return fallbackNote.rows[0] || null;
  }
}
\`\`\`

---

## Cache Eviction Policies

When Redis reaches max memory capacity, it enforces eviction strategies:

> [!IMPORTANT]
> - **volatile-lru**: Removes least recently used keys among those with an explicit TTL expiration.
> - **allkeys-lru**: Evicts least recently used keys across all stored data. *(Recommended for generic caching)*.
> - **allkeys-lfu**: Evicts least frequently used keys.
`
  },
  {
    id: 'note-react-hooks',
    title: 'Deep Dive into React 19 Hooks, Fiber Engine & State Synchronization',
    slug: 'react-hooks-deep-dive',
    topicSlug: 'react',
    subcategorySlug: 'hooks',
    excerpt: 'Master useEffect lifecycle, useMemo vs useCallback optimization, custom hook design patterns, and how React Fiber reconciles virtual DOM trees.',
    status: 'published',
    readTimeMinutes: 10,
    isPopular: true,
    viewCount: 2310,
    author: {
      name: 'Bhakti Agrawal',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
      role: 'Full-Stack & Systems Architect'
    },
    tags: ['react', 'javascript', 'hooks', 'performance', 'frontend'],
    createdAt: '2026-05-15T08:00:00Z',
    updatedAt: '2026-05-18T16:00:00Z',
    content: `
# React 19 Hooks & Reconciliation Deep Dive

React revolutionized web frontend development by shifting from manual DOM manipulation to a declarative state-driven model powered by **Virtual DOM** and the **React Fiber Reconciler**.

---

## Understanding \`useEffect\` & Dependency Arrays

\`useEffect\` synchronizes a React component with external systems (APIs, WebSockets, DOM event listeners).

\`\`\`tsx
import { useState, useEffect } from 'react';

export function NoteViewer({ noteId }: { noteId: string }) {
  const [note, setNote] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    async function fetchNote() {
      setLoading(true);
      try {
        const response = await fetch(\`/api/notes/\${noteId}\`, {
          signal: controller.signal
        });
        const data = await response.json();
        if (isMounted) setNote(data);
      } catch (err: any) {
        if (err.name !== 'AbortError') console.error('Fetch error:', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    fetchNote();

    // Clean-up function to prevent race conditions & memory leaks
    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [noteId]);

  if (loading) return <div className="animate-pulse">Loading note...</div>;
  return <article>{note?.title}</article>;
}
\`\`\`

---

## When to use \`useMemo\` and \`useCallback\`

> [!TIP]
> Do NOT wrap every single calculation or function in \`useMemo\` or \`useCallback\`. The overhead of memory allocation and dependency comparisons can exceed simple re-renders!

### Quick Comparison Matrix

- **\`useMemo\`**: Caches the **result value** of a complex calculation between renders.
- **\`useCallback\`**: Caches the **function reference** itself so child components wrapped in \`React.memo\` don't re-render unnecessarily.

\`\`\`tsx
// Caching expensive search filtering
const filteredNotes = useMemo(() => {
  return allNotes.filter(note => 
    note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    note.tags.some(tag => tag.includes(searchQuery))
  );
}, [allNotes, searchQuery]);

// Caching callback reference for child component
const handleSelectNote = useCallback((id: string) => {
  setActiveNoteId(id);
}, []);
\`\`\`
`
  },
  {
    id: 'note-nextjs-app-router',
    title: 'Next.js App Router Architecture: Server Components, Streaming & Rendering',
    slug: 'nextjs-app-router-architecture',
    topicSlug: 'nextjs',
    subcategorySlug: 'app-router',
    excerpt: 'Explore React Server Components (RSC), Dynamic vs Static Rendering, Suspense streaming, and Next.js 14 multi-layer caching architecture.',
    status: 'published',
    readTimeMinutes: 9,
    isPopular: true,
    viewCount: 1950,
    author: {
      name: 'Bhakti Agrawal',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
      role: 'Full-Stack & Systems Architect'
    },
    tags: ['nextjs', 'react', 'ssr', 'fullstack', 'architecture'],
    createdAt: '2026-05-18T10:00:00Z',
    updatedAt: '2026-05-20T12:00:00Z',
    content: `
# Next.js App Router Architecture

The Next.js **App Router** introduces a paradigm shift in full-stack web building by natively adopting **React Server Components (RSC)**.

![Next.js Request Lifecycle](/diagrams/nextjs-request-lifecycle.svg)

---

## React Server Components (RSC) vs Client Components

- **Server Components (Default)**: Rendered exclusively on the server. Zero JavaScript shipped to the browser bundle, direct access to backend resources (databases, file system).
- **Client Components (\`'use client'\`)**: Hydrated in the browser to provide interactivity, state (\`useState\`), effects (\`useEffect\`), and DOM listeners.

---

## Server Action Implementation Example

\`\`\`typescript
// app/actions/notes.ts
'use server'

import { revalidatePath } from 'next/cache';
import { db } from '@/lib/db';

export async function createNoteAction(formData: FormData) {
  const title = formData.get('title') as string;
  const content = formData.get('content') as string;
  const topicSlug = formData.get('topicSlug') as string;

  if (!title || !content) {
    throw new Error('Title and content are required fields.');
  }

  const newNote = await db.notes.create({
    title,
    content,
    topicSlug,
    slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    status: 'published',
    createdAt: new Date().toISOString()
  });

  // Revalidate cache for static pages
  revalidatePath('/notes');
  revalidatePath(\`/notes/\${topicSlug}\`);

  return { success: true, noteId: newNote.id };
}
\`\`\`
`
  },
  {
    id: 'note-system-design-scalability',
    title: 'System Design 101: Designing High Availability & Horizontal Scalability',
    slug: 'system-design-scalability',
    topicSlug: 'system-design',
    subcategorySlug: 'scalability',
    excerpt: 'Comprehensive blueprint for designing systems that scale from 1K to 10M active users: Load balancers, API gateways, database sharding, and message queues.',
    status: 'published',
    readTimeMinutes: 12,
    isPopular: true,
    viewCount: 3100,
    author: {
      name: 'Bhakti Agrawal',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
      role: 'Full-Stack & Systems Architect'
    },
    tags: ['system-design', 'scalability', 'microservices', 'architecture', 'backend'],
    createdAt: '2026-05-20T14:00:00Z',
    updatedAt: '2026-05-22T18:00:00Z',
    content: `
# Designing Scalable System Architectures

When scaling applications from thousands to millions of concurrent users, single-server monolithic setups fail. We must design for **horizontal scalability**, **fault tolerance**, and **high availability**.

![System Design Microservices Architecture](/diagrams/system-design-architecture.svg)

---

## Core Building Blocks of Scalable Systems

1. **DNS & CDN (Content Delivery Network)**: Route 53 & Cloudflare edge nodes serve static assets (JS, CSS, images) near the user with sub-20ms latency.
2. **Load Balancer (ALB)**: Distributes incoming web traffic across multiple application server instances in auto-scaling groups.
3. **API Gateway**: Handles rate limiting, authentication verification, SSL termination, and request routing to microservices.
4. **Caching Layer (Redis/Memcached)**: Offloads read queries from relational databases.
5. **Database Primary / Replica & Sharding**: Separates write operations (Primary DB) from read operations (Read Replicas).
6. **Asynchronous Message Queues (Kafka / RabbitMQ)**: Decouples heavy computations (image processing, email sending) from HTTP response cycles.

---

## CAP Theorem & System Trade-offs

The **CAP Theorem** states that a distributed data store can simultaneously provide at most two of the following three guarantees:

> [!WARNING]
> - **Consistency (C)**: Every read receives the most recent write or an error.
> - **Availability (A)**: Every non-failing node returns a non-error response.
> - **Partition Tolerance (P)**: The system continues to operate despite network partition drops.
`
  }
];

export const INITIAL_QUESTIONS: InterviewQuestion[] = [
  {
    id: 'q-react-1',
    question: 'What is the React Virtual DOM and how does the reconciliation process work?',
    topicSlug: 'react',
    difficulty: 'Medium',
    tags: ['react', 'virtual-dom', 'reconciliation', 'fiber'],
    status: 'published',
    createdAt: '2026-05-01T00:00:00Z',
    updatedAt: '2026-05-01T00:00:00Z',
    answer: `The **Virtual DOM (VDOM)** is a lightweight, in-memory JavaScript representation of the actual DOM nodes.

When a component's state or props change, React constructs a new Virtual DOM tree. It then compares this new tree with the previous Virtual DOM tree using a heuristic diffing algorithm called **Reconciliation**.

### How Reconciliation Works:
1. **Diffing Trees**: React compares root elements. If element types differ (e.g., \`<div>\` changed to \`<span>\`), React tears down the entire tree and builds a new one.
2. **Keyed Lists**: When rendering lists, React uses the \`key\` prop to match children between renders, minimizing costly DOM node movement.
3. **Fiber Reconciler**: Introduced in React 16, Fiber splits work into incremental units, allowing React to pause, resume, or abort rendering work based on browser priority queues.`,
    codeExample: `// Bad list rendering without unique keys
{items.map((item, index) => <li key={index}>{item.title}</li>)}

// Recommended list rendering with unique ID
{items.map(item => <li key={item.id}>{item.title}</li>)}`
  },
  {
    id: 'q-docker-1',
    question: 'What is the difference between Docker COPY and ADD directives in a Dockerfile?',
    topicSlug: 'docker',
    difficulty: 'Easy',
    tags: ['docker', 'dockerfile', 'devops'],
    status: 'published',
    createdAt: '2026-05-02T00:00:00Z',
    updatedAt: '2026-05-02T00:00:00Z',
    answer: `Both **\`COPY\`** and **\`ADD\`** copy files from the host filesystem into the Docker image filesystem, but they differ in capabilities:

1. **\`COPY\` (Recommended)**: Simply copies local files/directories from the build context into the container. It is transparent and safe.
2. **\`ADD\`**: In addition to local file copying, \`ADD\` can automatically extract tar archives (\`.tar.gz\`) and download files directly from remote URLs.

> **Best Practice**: Use \`COPY\` for all standard code/file copying. Only use \`ADD\` if you explicitly need automatic \`.tar\` archive extraction.`,
    codeExample: `# Preferred standard file copy
COPY package.json ./

# Automatic archive extraction (Use with caution)
ADD archive.tar.gz /var/www/html/`
  },
  {
    id: 'q-redis-1',
    question: 'Explain the Cache-Aside pattern vs Write-Through and Write-Back caching in Redis.',
    topicSlug: 'redis',
    difficulty: 'Hard',
    tags: ['redis', 'caching', 'system-design'],
    status: 'published',
    createdAt: '2026-05-03T00:00:00Z',
    updatedAt: '2026-05-03T00:00:00Z',
    answer: `Different caching strategies balance performance, data consistency, and database write stress:

### 1. Cache-Aside (Lazy Loading)
The application handles cache interaction directly. Reads check Redis first; on miss, data is read from DB and populated into Redis. Writes update DB directly and invalidate cache key.
* **Pros**: Cache only stores requested data.
* **Cons**: Potential cache miss latency on first read.

### 2. Write-Through Caching
Application writes to Cache first, and the Cache immediately writes synchronously to the Database before returning success.
* **Pros**: Cache is never stale.
* **Cons**: Write latency is higher due to dual write.

### 3. Write-Back (Write-Behind) Caching
Application writes to Cache, which acknowledges immediately. Cache asynchronously batches writes to the underlying Database.
* **Pros**: Ultra-fast write throughput.
* **Cons**: Risk of data loss if Redis crashes before async DB write completes.`
  },
  {
    id: 'q-js-1',
    question: 'Explain the JavaScript Event Loop, Call Stack, Microtask Queue, and Macrotask Queue.',
    topicSlug: 'javascript',
    difficulty: 'Medium',
    tags: ['javascript', 'event-loop', 'async', 'promises'],
    status: 'published',
    createdAt: '2026-05-04T00:00:00Z',
    updatedAt: '2026-05-04T00:00:00Z',
    answer: `JavaScript is single-threaded, but achieves asynchronous execution via the **Event Loop**.

1. **Call Stack**: Executes synchronous code line-by-line.
2. **Microtask Queue**: High priority queue holding \`Promise.then()\`, \`async/await\`, \`queueMicrotask()\`, and \`MutationObserver\`.
3. **Macrotask (Task) Queue**: Holds \`setTimeout()\`, \`setInterval()\`, \`setImmediate()\`, and I/O callbacks.

### Execution Priority Order:
1. Execute all synchronous code on the Call Stack until empty.
2. Flush **ALL** jobs in the Microtask Queue before moving on.
3. Pick **ONE** job from the Macrotask Queue and run it.
4. Repeat loop.`,
    codeExample: `console.log('1');

setTimeout(() => console.log('2: Macrotask'), 0);

Promise.resolve().then(() => console.log('3: Microtask'));

console.log('4');

// Output order: 1, 4, 3: Microtask, 2: Macrotask`
  },
  {
    id: 'q-sys-1',
    question: 'How would you design a distributed Rate Limiter (e.g. 100 requests per minute)?',
    topicSlug: 'system-design',
    difficulty: 'Hard',
    tags: ['system-design', 'redis', 'rate-limiting', 'algorithms'],
    status: 'published',
    createdAt: '2026-05-05T00:00:00Z',
    updatedAt: '2026-05-05T00:00:00Z',
    answer: `A distributed **Rate Limiter** protects API endpoints from abusive traffic and Denial of Service (DoS) attacks.

### Algorithm Choices:
1. **Token Bucket**: Tokens are added to a bucket at fixed rate. Requests consume tokens. (Handles burst traffic well).
2. **Leaky Bucket**: Requests enter queue and leak out at constant rate.
3. **Sliding Window Log / Counter (Redis)**: Uses Redis Sorted Sets (\`ZSET\`) or atomic counters (\`INCR\` + \`EXPIRE\`).

### Redis Sliding Window Implementation:
Maintain a Redis \`ZSET\` for each user IP where score and member are timestamp in milliseconds.
1. Remove all entries older than \`now - 60,000ms\` (\`ZREMRANGEBYSCORE\`).
2. Count remaining elements in \`ZSET\` (\`ZCARD\`).
3. If count exceeds limit (100), reject request with HTTP 429 Too Many Requests.
4. Otherwise add current request timestamp (\`ZADD\`) and proceed.`
  }
];
