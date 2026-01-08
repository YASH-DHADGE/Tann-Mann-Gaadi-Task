-- migrations/001_create_submissions.sql
-- Database migration script for the submissions table

-- Create the submissions table
CREATE TABLE IF NOT EXISTS submissions (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    phone_number VARCHAR(20) NOT NULL,
    email VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create index on email for faster lookups (optional)
CREATE INDEX IF NOT EXISTS idx_submissions_email ON submissions(email);

-- Create index on created_at for sorting (optional)
CREATE INDEX IF NOT EXISTS idx_submissions_created_at ON submissions(created_at DESC);
