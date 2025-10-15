import { query } from '../db.js';
import bcrypt from 'bcrypt';

export interface Company {
  id: number;
  company_name: string;
  company_email: string;
  password_hash: string;
  phone_number?: string;
  address?: string;
  city?: string;
  state?: string;
  zip_code?: string;
  country?: string;
  website?: string;
  logo_url?: string;
  registration_date: Date;
  is_verified: boolean;
  firebase_uid?: string;
}

export interface CompanyProfile {
  id: number;
  company_id: number;
  industry?: string;
  company_size?: string;
  description?: string;
  founded_year?: number;
  ceo_name?: string;
  updated_at: Date;
}

export interface VerificationToken {
  id: number;
  company_id: number;
  token: string;
  token_type: string;
  expires_at: Date;
  created_at: Date;
}

export class CompanyModel {
  static async create(companyData: {
    company_name: string;
    company_email: string;
    password: string;
    phone_number?: string;
    firebase_uid?: string;
  }): Promise<Company> {
    const hashedPassword = await bcrypt.hash(companyData.password, 12);
    
    const result = await query(
      `INSERT INTO companies (company_name, company_email, password_hash, phone_number, firebase_uid)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [
        companyData.company_name,
        companyData.company_email,
        hashedPassword,
        companyData.phone_number,
        companyData.firebase_uid,
      ]
    );
    
    return result.rows[0];
  }

  static async findByEmail(email: string): Promise<Company | null> {
    const result = await query(
      'SELECT * FROM companies WHERE company_email = $1',
      [email]
    );
    
    return result.rows[0] || null;
  }

  static async findById(id: number): Promise<Company | null> {
    const result = await query(
      'SELECT * FROM companies WHERE id = $1',
      [id]
    );
    
    return result.rows[0] || null;
  }

  static async findByFirebaseUid(firebase_uid: string): Promise<Company | null> {
    const result = await query(
      'SELECT * FROM companies WHERE firebase_uid = $1',
      [firebase_uid]
    );
    
    return result.rows[0] || null;
  }

  static async update(id: number, updateData: Partial<Company>): Promise<Company> {
    const fields = Object.keys(updateData).filter(key => key !== 'id');
    const values = fields.map((field, index) => `$${index + 2}`);
    
    const queryText = `
      UPDATE companies 
      SET ${fields.map(field => `${field} = $${fields.indexOf(field) + 2}`).join(', ')}
      WHERE id = $1
      RETURNING *
    `;
    
    const result = await query(queryText, [id, ...Object.values(updateData)]);
    return result.rows[0];
  }

  static async verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
    return await bcrypt.compare(password, hashedPassword);
  }

  static async createProfile(companyId: number, profileData: Partial<CompanyProfile>): Promise<CompanyProfile> {
    const result = await query(
      `INSERT INTO company_profiles (company_id, industry, company_size, description, founded_year, ceo_name)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [
        companyId,
        profileData.industry,
        profileData.company_size,
        profileData.description,
        profileData.founded_year,
        profileData.ceo_name,
      ]
    );
    
    return result.rows[0];
  }

  static async updateProfile(companyId: number, profileData: Partial<CompanyProfile>): Promise<CompanyProfile> {
    const fields = Object.keys(profileData).filter(key => key !== 'id' && key !== 'company_id');
    const values = fields.map((field, index) => `$${index + 2}`);
    
    const queryText = `
      UPDATE company_profiles 
      SET ${fields.map(field => `${field} = $${fields.indexOf(field) + 2}`).join(', ')}, updated_at = CURRENT_TIMESTAMP
      WHERE company_id = $1
      RETURNING *
    `;
    
    const result = await query(queryText, [companyId, ...Object.values(profileData)]);
    return result.rows[0];
  }

  static async getProfile(companyId: number): Promise<CompanyProfile | null> {
    const result = await query(
      'SELECT * FROM company_profiles WHERE company_id = $1',
      [companyId]
    );
    
    return result.rows[0] || null;
  }

  static async createVerificationToken(
    companyId: number,
    token: string,
    tokenType: string,
    expiresAt: Date
  ): Promise<VerificationToken> {
    const result = await query(
      `INSERT INTO verification_tokens (company_id, token, token_type, expires_at)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [companyId, token, tokenType, expiresAt]
    );
    
    return result.rows[0];
  }

  static async findVerificationToken(token: string, tokenType: string): Promise<VerificationToken | null> {
    const result = await query(
      'SELECT * FROM verification_tokens WHERE token = $1 AND token_type = $2 AND expires_at > NOW()',
      [token, tokenType]
    );
    
    return result.rows[0] || null;
  }

  static async deleteVerificationToken(token: string): Promise<void> {
    await query(
      'DELETE FROM verification_tokens WHERE token = $1',
      [token]
    );
  }

  static async markAsVerified(companyId: number): Promise<Company> {
    const result = await query(
      'UPDATE companies SET is_verified = true WHERE id = $1 RETURNING *',
      [companyId]
    );
    
    return result.rows[0];
  }
}

export default CompanyModel;
