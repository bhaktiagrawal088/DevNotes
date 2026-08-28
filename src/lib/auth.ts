import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';

export interface AdminPayload {
  email: string;
  role: 'admin';
  iat?: number;
  exp?: number;
}

export class AuthService {
  private static getJwtSecret(): string {
    return process.env.JWT_SECRET || 'devnotes_super_secret_jwt_key_2026';
  }

  static verifyAdminCredentials(inputEmail?: string, inputPassword?: string): boolean {
    const expectedEmail = (process.env.ADMIN_EMAIL || 'admin@devnotes.com').trim().toLowerCase();
    const expectedPassword = (process.env.ADMIN_PASSWORD || 'admin123').trim();

    const email = (inputEmail || '').trim().toLowerCase();
    const password = (inputPassword || '').trim();

    const isEmailMatch = email === expectedEmail;
    const isPasswordMatch = password === expectedPassword;

    if (!isEmailMatch || !isPasswordMatch) {
      console.warn(`[AUTH FAILED] Input Email: "${email}", Expected Email: "${expectedEmail}". Password Match: ${isPasswordMatch}`);
    }

    return isEmailMatch && isPasswordMatch;
  }

  static generateToken(email: string): string {
    return jwt.sign({ email, role: 'admin' }, this.getJwtSecret(), { expiresIn: '7d' });
  }

  static verifyToken(token: string): AdminPayload | null {
    try {
      return jwt.verify(token, this.getJwtSecret()) as AdminPayload;
    } catch {
      return null;
    }
  }

  static getAdminSession(): AdminPayload | null {
    try {
      const cookieStore = cookies();
      const token = cookieStore.get('admin_token')?.value;
      if (!token) return null;
      return this.verifyToken(token);
    } catch {
      return null;
    }
  }
}
