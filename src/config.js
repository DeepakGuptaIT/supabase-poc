const path = require('path');
const dotenv = require('dotenv');

// Load environment variables from the local .env file.
// This file is ignored by Git and should contain your private Supabase credentials.
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const { SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY } = process.env;

// Ensure required env variables are present before creating clients.
if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    throw new Error(
        'Missing required environment variables. Copy .env.example to .env and set SUPABASE_URL and SUPABASE_ANON_KEY.'
    );
}

module.exports = {
    SUPABASE_URL,
    SUPABASE_ANON_KEY,
    SUPABASE_SERVICE_ROLE_KEY
};
