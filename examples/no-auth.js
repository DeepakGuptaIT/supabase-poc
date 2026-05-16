const { anonClient } = require('../src/supabaseClient');
const { testConnection, getOrdersWithDetails } = require('../src/dbOperations');

// This example uses the anonymous Supabase client.
// It assumes the target table(s) permit public access or have RLS policies allowing anon reads.
async function main() {
    console.log('📡 Running no-auth example with Supabase anon key');

    await testConnection(anonClient);
    await getOrdersWithDetails(anonClient);

    console.log('✅ No-auth example complete.');
}

main().catch((err) => {
    console.error('Unexpected error:', err.message);
    process.exit(1);
});
