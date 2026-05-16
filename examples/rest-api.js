// Simple Supabase REST API example without using supabase-js.

const https = require('https');

const { SUPABASE_URL, SUPABASE_ANON_KEY } = require('../src/config');

const BASE_URL = `${SUPABASE_URL}/rest/v1/products`;

/**
 * Execute a REST API request to Supabase.
 */
function restRequest(url, method = 'GET', body = null) {

    return new Promise((resolve, reject) => {

        const req = https.request(url, {
            method,
            headers: {
                apikey: SUPABASE_ANON_KEY,
                // Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
                'Content-Type': 'application/json'
            }
        }, (res) => {

            let response = '';

            res.on('data', chunk => {
                response += chunk;
            });

            res.on('end', () => {

                const data = response ? JSON.parse(response) : null;

                if (res.statusCode >= 400) {
                    reject(new Error(JSON.stringify(data)));
                    return;
                }

                resolve(data);
            });
        });

        req.on('error', reject);

        if (body) {
            req.write(JSON.stringify(body));
        }

        req.end();
    });
}

/**
 * Fetch all products.
 */
async function fetchProducts() {

    const products = await restRequest(BASE_URL);

    console.log('\n✅ Products');
    console.table(products);
}

/**
 * Fetch product by id.
 */
async function fetchProductById(id) {

    const products = await restRequest(
        `${BASE_URL}?id=eq.${id}`
    );

    console.log('\n✅ Product');
    console.table(products);
}

/**
 * Create a new product.
 */
async function createProduct(name, price) {

    const product = await restRequest(
        BASE_URL,
        'POST',
        { name, price }
    );

    console.log('\n✅ Product Created');
    console.table(product);
}

/**
 * Run REST API examples.
 */
async function main() {

    try {

        await fetchProducts();

        await fetchProductById('177d6606-bb24-4986-bb8a-fec77a82c97c');

        // await createProduct(
        //     `Potato`,
        //     999
        // );

    } catch (err) {

        console.error('\n❌ REST API Error');
        console.error(err.message);
    }
}

main();