-- Company Registration & Verification Module Database Schema
-- PostgreSQL 15

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create companies table
CREATE TABLE companies (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    firebase_uid VARCHAR(255) UNIQUE NOT NULL,
    company_name VARCHAR(255) NOT NULL,
    company_type VARCHAR(100) NOT NULL, -- 'LLC', 'Corporation', 'Partnership', 'Sole Proprietorship', etc.
    registration_number VARCHAR(100) UNIQUE,
    tax_id VARCHAR(100) UNIQUE,
    industry VARCHAR(100) NOT NULL,
    company_size VARCHAR(50) NOT NULL, -- '1-10', '11-50', '51-200', '201-500', '500+'
    founded_year INTEGER,
    website VARCHAR(255),
    description TEXT,
    logo_url VARCHAR(500),
    status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'verified', 'rejected', 'suspended')),
    verification_level INTEGER DEFAULT 0 CHECK (verification_level >= 0 AND verification_level <= 5),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create company_addresses table
CREATE TABLE company_addresses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    address_type VARCHAR(50) NOT NULL CHECK (address_type IN ('headquarters', 'branch', 'mailing', 'billing')),
    street_address VARCHAR(255) NOT NULL,
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100) NOT NULL,
    postal_code VARCHAR(20) NOT NULL,
    country VARCHAR(100) NOT NULL DEFAULT 'United States',
    is_primary BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create company_contacts table
CREATE TABLE company_contacts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    contact_type VARCHAR(50) NOT NULL CHECK (contact_type IN ('primary', 'technical', 'billing', 'legal')),
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    position VARCHAR(100),
    is_primary BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create company_documents table
CREATE TABLE company_documents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    document_type VARCHAR(100) NOT NULL, -- 'business_license', 'tax_certificate', 'insurance', 'incorporation', etc.
    document_name VARCHAR(255) NOT NULL,
    document_url VARCHAR(500) NOT NULL,
    file_size INTEGER,
    mime_type VARCHAR(100),
    upload_date TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    verification_status VARCHAR(50) DEFAULT 'pending' CHECK (verification_status IN ('pending', 'verified', 'rejected')),
    verified_by UUID, -- admin user who verified
    verified_at TIMESTAMP WITH TIME ZONE,
    rejection_reason TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create company_verification_logs table
CREATE TABLE company_verification_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    action VARCHAR(100) NOT NULL, -- 'registration', 'verification', 'rejection', 'suspension', etc.
    performed_by UUID, -- admin user who performed the action
    previous_status VARCHAR(50),
    new_status VARCHAR(50),
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create user_sessions table for JWT session management
CREATE TABLE user_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    firebase_uid VARCHAR(255) NOT NULL,
    company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
    jwt_token_hash VARCHAR(255) NOT NULL,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    last_accessed TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create admin_users table for verification management
CREATE TABLE admin_users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    firebase_uid VARCHAR(255) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    role VARCHAR(50) DEFAULT 'verifier' CHECK (role IN ('admin', 'verifier', 'super_admin')),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX idx_companies_firebase_uid ON companies(firebase_uid);
CREATE INDEX idx_companies_status ON companies(status);
CREATE INDEX idx_companies_verification_level ON companies(verification_level);
CREATE INDEX idx_company_addresses_company_id ON company_addresses(company_id);
CREATE INDEX idx_company_addresses_type ON company_addresses(address_type);
CREATE INDEX idx_company_contacts_company_id ON company_contacts(company_id);
CREATE INDEX idx_company_contacts_type ON company_contacts(contact_type);
CREATE INDEX idx_company_documents_company_id ON company_documents(company_id);
CREATE INDEX idx_company_documents_type ON company_documents(document_type);
CREATE INDEX idx_company_documents_status ON company_documents(verification_status);
CREATE INDEX idx_verification_logs_company_id ON company_verification_logs(company_id);
CREATE INDEX idx_user_sessions_firebase_uid ON user_sessions(firebase_uid);
CREATE INDEX idx_user_sessions_company_id ON user_sessions(company_id);
CREATE INDEX idx_user_sessions_active ON user_sessions(is_active);
CREATE INDEX idx_admin_users_firebase_uid ON admin_users(firebase_uid);
CREATE INDEX idx_admin_users_role ON admin_users(role);

-- Create triggers for updated_at timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_companies_updated_at BEFORE UPDATE ON companies
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_company_addresses_updated_at BEFORE UPDATE ON company_addresses
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_company_contacts_updated_at BEFORE UPDATE ON company_contacts
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_company_documents_updated_at BEFORE UPDATE ON company_documents
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_admin_users_updated_at BEFORE UPDATE ON admin_users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert sample admin user (replace with actual Firebase UID)
-- INSERT INTO admin_users (firebase_uid, email, first_name, last_name, role) 
-- VALUES ('sample-firebase-uid', 'admin@bluestock.com', 'Admin', 'User', 'super_admin');

-- Create views for common queries
CREATE VIEW company_profile_view AS
SELECT 
    c.id,
    c.firebase_uid,
    c.company_name,
    c.company_type,
    c.registration_number,
    c.tax_id,
    c.industry,
    c.company_size,
    c.founded_year,
    c.website,
    c.description,
    c.logo_url,
    c.status,
    c.verification_level,
    c.created_at,
    c.updated_at,
    -- Primary address
    pa.street_address as primary_address,
    pa.city as primary_city,
    pa.state as primary_state,
    pa.postal_code as primary_postal_code,
    pa.country as primary_country,
    -- Primary contact
    pc.first_name as primary_contact_first_name,
    pc.last_name as primary_contact_last_name,
    pc.email as primary_contact_email,
    pc.phone as primary_contact_phone,
    pc.position as primary_contact_position
FROM companies c
LEFT JOIN company_addresses pa ON c.id = pa.company_id AND pa.is_primary = TRUE
LEFT JOIN company_contacts pc ON c.id = pc.company_id AND pc.is_primary = TRUE;

-- Create function to get company verification progress
CREATE OR REPLACE FUNCTION get_company_verification_progress(company_uuid UUID)
RETURNS TABLE (
    total_documents INTEGER,
    verified_documents INTEGER,
    pending_documents INTEGER,
    rejected_documents INTEGER,
    verification_percentage NUMERIC
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        COUNT(*)::INTEGER as total_documents,
        COUNT(CASE WHEN verification_status = 'verified' THEN 1 END)::INTEGER as verified_documents,
        COUNT(CASE WHEN verification_status = 'pending' THEN 1 END)::INTEGER as pending_documents,
        COUNT(CASE WHEN verification_status = 'rejected' THEN 1 END)::INTEGER as rejected_documents,
        CASE 
            WHEN COUNT(*) = 0 THEN 0
            ELSE ROUND((COUNT(CASE WHEN verification_status = 'verified' THEN 1 END)::NUMERIC / COUNT(*)::NUMERIC) * 100, 2)
        END as verification_percentage
    FROM company_documents 
    WHERE company_id = company_uuid;
END;
$$ LANGUAGE plpgsql;