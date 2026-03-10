import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://zdkojggnpujpmscxswoe.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inpka29qZ2ducHVqcG1zY3hzd29lIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMwNDA2MzMsImV4cCI6MjA3ODYxNjYzM30.xCAGGM1xNLFqkgEKLg4x9-HXkwSpRJKF1XJNKMUME60';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
