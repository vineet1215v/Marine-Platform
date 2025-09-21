const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://qnmcjykskzkadrxtitel.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFubWNqeWtza3prYWRyeHRpdGVsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgzNDU0MTgsImV4cCI6MjA3MzkyMTQxOH0.EPQ4mIZc4j9_sW8GC5CHdpbjtm9JHMT08JDAvWw3xOQ';

const supabase = createClient(supabaseUrl, supabaseKey);

module.exports = supabase;
