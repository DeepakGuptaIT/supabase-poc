const { anonClient } = require('./src/supabaseClient');

// Use test auth credentials from .env. If the values are missing, a temporary user email is generated.
let email = process.env.AUTH_TEST_EMAIL || `test${Math.random().toString(36).slice(2, 8)}@example.com`;
// let email = `test${Math.random().toString(36).slice(2, 8)}@example.com`;
const password = process.env.AUTH_TEST_PASSWORD || 'Password123!';

/**
 * Create a user with Supabase Auth using the anonymous client.
 * Existing users may return a 400 status if the user already exists.
 */
async function signUp() {
    email = `test${Math.random().toString(36).slice(2, 8)}@example.com`;
    const { data, error } = await anonClient.auth.signUp({
        email,
        password
    });

    if (error && error.status !== 400) {
        throw new Error(`Signup failed: ${error.message}`);
    }
    console.log('Signup response:', data);
    return { data, error };
}

/**
 * Sign in to Supabase using email/password credentials.
 * Returns the authenticated session.
 */
async function login() {
    const { data, error } = await anonClient.auth.signInWithPassword({
        email,
        password
    });

    if (error) {
        throw new Error(`Login failed: ${error.message}`);
    }

    return data.session;
}

/**
 * Main script for auth.js.
 * This script creates or reuses a user and prints the resulting session details.
 */
async function main() {
    console.log('🔐 Running auth example');
    console.log(`Using email: ${email}`);

    // const { error: signUpError } = await signUp();
    // if (signUpError) {
    //     console.warn('⚠️ Signup warning:', signUpError.message);
    // }

    const session = await login();
    console.log('✅ Logged in successfully');
    console.log('User ID:', session.user?.id);
    console.log('Access token:', session.access_token ? session.access_token : 'none');
}

main().catch((err) => {
    console.error('Unexpected error:', err.message);
    process.exit(1);
});
