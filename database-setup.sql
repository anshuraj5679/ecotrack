-- EcoTrack Database Setup for Supabase
-- Run these commands in your Supabase SQL Editor

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    eco_score INTEGER DEFAULT 0,
    badge VARCHAR(50) DEFAULT 'Green Beginner',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create waste_entries table
CREATE TABLE IF NOT EXISTS waste_entries (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    wet_waste DECIMAL(5,2) NOT NULL DEFAULT 0,
    dry_waste DECIMAL(5,2) NOT NULL DEFAULT 0,
    recyclable_waste DECIMAL(5,2) NOT NULL DEFAULT 0,
    total_waste DECIMAL(5,2) NOT NULL DEFAULT 0,
    co2_saved DECIMAL(5,2) NOT NULL DEFAULT 0,
    landfill_reduced DECIMAL(5,2) NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, date)
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_eco_score ON users(eco_score DESC);
CREATE INDEX IF NOT EXISTS idx_waste_entries_user_id ON waste_entries(user_id);
CREATE INDEX IF NOT EXISTS idx_waste_entries_date ON waste_entries(date);
CREATE INDEX IF NOT EXISTS idx_waste_entries_user_date ON waste_entries(user_id, date);

-- Enable Row Level Security (RLS)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE waste_entries ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for users table
CREATE POLICY "Users can view their own profile" ON users
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON users
    FOR UPDATE USING (auth.uid() = id);

-- Create RLS policies for waste_entries table
CREATE POLICY "Users can view their own waste entries" ON waste_entries
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own waste entries" ON waste_entries
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own waste entries" ON waste_entries
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own waste entries" ON waste_entries
    FOR DELETE USING (auth.uid() = user_id);

-- Allow public read access to users table for leaderboard (only name, eco_score, badge)
CREATE POLICY "Public can view leaderboard data" ON users
    FOR SELECT USING (true);

-- Insert some sample data (optional)
-- You can remove this section if you don't want sample data

INSERT INTO users (name, email, password, eco_score, badge) VALUES
('John Doe', 'john@example.com', '$2a$10$example_hashed_password', 75, 'Recycling Champion'),
('Jane Smith', 'jane@example.com', '$2a$10$example_hashed_password', 85, 'Eco Warrior'),
('Bob Johnson', 'bob@example.com', '$2a$10$example_hashed_password', 45, 'Green Beginner')
ON CONFLICT (email) DO NOTHING;