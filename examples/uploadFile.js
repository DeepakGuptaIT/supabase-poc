const fs = require('fs');

const { getServiceRoleClient, getAuthClient } = require('../src/supabaseClient');
const { getAccessToken } = require('../src/authSession');
async function uploadFile() {

    const fileBuffer = fs.readFileSync('./sample.txt');
    const token = await getAccessToken();
    console.log(token);
    const { data, error } = await getServiceRoleClient().storage
        .from('deepak-bucket')
        .upload(
            `sample-${Date.now()}.txt`,
            fileBuffer,
            {
                contentType: 'text/plain'
            }
        );

    if (error) {
        console.error('❌ Upload failed');
        console.error(error.message);
        return;
    }

    console.log('✅ File uploaded');
    console.log(data);
}

uploadFile();