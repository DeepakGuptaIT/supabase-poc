const { anonClient, getAuthClient } = require('./src/supabaseClient');
const { getOrdersWithDetails } = require('./src/dbOperations');

// Read auth credentials from .env. These must exist for this example.
const email = process.env.AUTH_TEST_EMAIL;
const password = process.env.AUTH_TEST_PASSWORD;

if (!email || !password) {
    console.error('Missing AUTH_TEST_EMAIL or AUTH_TEST_PASSWORD in .env');
    process.exit(1);
}

/**
 * Sign in using Supabase Auth and return the access token.
 */
async function signIn() {
    const { data, error } = await anonClient.auth.signInWithPassword({
        email,
        password
    });

    if (error) {
        throw new Error(`Login failed: ${error.message}`);
    }

    return data.session.access_token;
}

/**
 * Main example flow for queryWithAuth.js.
 * It signs in, creates an authenticated client, and runs authorized queries.
 */
async function main() {
    console.log('🔐 Running auth query example');
    console.log(`Using email: ${email}`);

    const token = await signIn();
    const authClient = getAuthClient(token);

    const { data, error } = await authClient.from('users').select('*').limit(5);
    if (error) {
        throw new Error(`Auth query failed: ${error.message}`);
    }

    console.log('✅ Authenticated query result:');
    console.table(data);

    await getOrdersWithDetails(authClient);
}

main().catch((err) => {
    console.error('Unexpected error:', err.message);
    process.exit(1);
});
