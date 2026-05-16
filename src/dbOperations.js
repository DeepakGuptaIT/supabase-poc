/**
 * Test whether the Supabase client can read from the users table.
 */
async function testConnection(client) {
    const { data, error } = await client.from('users').select('id, name, role').limit(3);

    if (error) {
        console.error('❌ Connection test failed:', error.message);
        return;
    }

    console.log('✅ Supabase connection is working. Sample users:');
    console.table(data);
}

/**
 * Insert sample user and product rows for demonstration purposes.
 */
async function insertSampleData(client) {
    const timestamp = Date.now();

    const { data: user, error: userError } = await client
        .from('users')
        .insert({
            name: `User_${timestamp}`,
            role: 'USER'
        })
        .select()
        .single();

    if (userError) {
        console.error('❌ User insert failed:', userError.message);
        return null;
    }

    const { data: product1, error: product1Error } = await client
        .from('products')
        .insert({
            name: `Product_A_${timestamp}`,
            price: 1200
        })
        .select()
        .single();

    const { data: product2, error: product2Error } = await client
        .from('products')
        .insert({
            name: `Product_B_${timestamp}`,
            price: 4500
        })
        .select()
        .single();

    if (product1Error || product2Error) {
        console.error('❌ Product insert failed:', product1Error?.message || product2Error?.message);
        return null;
    }

    console.log('✅ Sample data inserted:', { user, product1, product2 });
    return { user, product1, product2 };
}

/**
 * Fetch orders with related users and products using Supabase relational selects.
 */
async function getOrdersWithDetails(client) {
    const { data, error } = await client.from('orders').select(`
    id,
    users(name, role),
    order_products(
      product:products(name, price)
    )
  `);

    if (error) {
        console.error('❌ Fetch orders failed:', error.message);
        return;
    }

    console.log('✅ Orders with related users and products:');
    console.dir(data, { depth: null });
}

module.exports = {
    testConnection,
    insertSampleData,
    getOrdersWithDetails
};
