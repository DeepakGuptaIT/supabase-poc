const { createClient } = require('@supabase/supabase-js');
const { SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY } = require('./config');

// Create a reusable anonymous client for public or unauthenticated queries.
const anonClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

/**
 * Create a Supabase client that includes a user bearer token for authenticated requests.
 */
function getAuthClient(accessToken) {
    return createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
        global: {
            headers: {
                Authorization: `Bearer ${accessToken}`
            }
        }
    });
}

/**
 * Create a server-side Supabase client using the service role key.
 * This client should only be used in trusted server environments.
 */
function getServiceRoleClient() {
    if (!SUPABASE_SERVICE_ROLE_KEY) {
        throw new Error('SUPABASE_SERVICE_ROLE_KEY is missing in .env');
    }

    return createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
}

module.exports = {
    anonClient,
    getAuthClient,
    getServiceRoleClient
};
