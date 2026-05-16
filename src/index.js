const { anonClient } = require('./supabaseClient');
const { testConnection, insertSampleData, getOrdersWithDetails } = require('./dbOperations');

/**
 * Main application flow for the Supabase POC.
 * Uses the anonymous client to run a connection test, insert sample rows, and display order relations.
 */
async function main() {
    console.log('🚀 Starting Supabase POC using src modules');

    await testConnection(anonClient);

    const sampleData = await insertSampleData(anonClient);
    if (!sampleData) {
        console.warn('⚠️ Sample data insert failed or was skipped.');
        return;
    }

    await getOrdersWithDetails(anonClient);

    console.log('✅ Root src/index script completed.');
    console.log('Tip: use `npm run no-auth` or `npm run with-auth` for example flows.');
}

main().catch((err) => {
    console.error('Unexpected error:', err.message);
    process.exit(1);
});
