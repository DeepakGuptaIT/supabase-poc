const { anonClient, getAuthClient } = require('../src/supabaseClient');
const { getOrdersWithDetails } = require('../src/dbOperations');

async function signUp(email, password) {
    const { data, error } = await anonClient.auth.signUp({
        email,
        password
    });

    if (error && error.status !== 400) {
        throw new Error(`Signup failed: ${error.message}`);
    }

    return { data, error };
}

async function signIn(email, password) {
    const { data, error } = await anonClient.auth.signInWithPassword({
        email,
        password
    });

    if (error) {
        throw new Error(`Login failed: ${error.message}`);
    }

    return data.session.access_token;
}

async function main() {
    const email = process.env.AUTH_TEST_EMAIL || `poc-user-${Date.now()}@example.com`;
    const password = process.env.AUTH_TEST_PASSWORD || 'Password123!';

    console.log('🔐 Running auth example using Supabase Auth');
    console.log(`Using email: ${email}`);

    const { error: signUpError } = await signUp(email, password);

    if (signUpError) {
        console.warn('⚠️ Sign-up warning:', signUpError.message);
    }

    const token = await signIn(email, password);
    const authClient = getAuthClient(token);

    console.log('✅ Authenticated successfully. Making an authorized query...');
    await getOrdersWithDetails(authClient);

    console.log('✅ Auth example complete.');
}

main().catch((err) => {
    console.error('Unexpected error:', err.message);
    process.exit(1);
});
