const { anonClient } = require('./supabaseClient');

const EMAIL = process.env.AUTH_TEST_EMAIL;
const PASSWORD = process.env.AUTH_TEST_PASSWORD;

let accessToken = null;

/**
 * Login once and cache access token.
 */
async function getAccessToken() {

    if (accessToken) {
        return accessToken;
    }

    const { data, error } =
        await anonClient.auth.signInWithPassword({
            email: EMAIL,
            password: PASSWORD
        });

    if (error) {
        throw new Error(error.message);
    }

    accessToken = data.session.access_token;

    return accessToken;
}

module.exports = {
    getAccessToken
};