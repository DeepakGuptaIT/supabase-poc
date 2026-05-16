const { anonClient } = require('./src/supabaseClient');

const email = process.env.AUTH_TEST_EMAIL || `poc-user-${Date.now()}@example.com`;
const password = process.env.AUTH_TEST_PASSWORD || 'Password123!';

async function signUp() {
    const { data, error } = await anonClient.auth.signUp({
        email,
        password
    });

    if (error && error.status !== 400) {
        throw new Error(`Signup failed: ${error.message}`);
    }

    return { data, error };
}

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

async function main() {
    console.log('🔐 Running auth example');
    console.log(`Using email: ${email}`);

    const { error: signUpError } = await signUp();
    if (signUpError) {
        console.warn('⚠️ Signup warning:', signUpError.message);
    }

    const session = await login();
    console.log('✅ Logged in successfully');
    console.log('User ID:', session.user?.id);
    console.log('Access token:', session.access_token ? '[redacted]' : 'none');
}

main().catch((err) => {
    console.error('Unexpected error:', err.message);
    process.exit(1);
});
