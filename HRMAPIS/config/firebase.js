const admin=require("firebase-admin")
const path = require('path')
const fs = require('fs')

// resolve the service account key location and verify it exists
const serviceAccountPath = path.resolve(__dirname, './serviceAccountKey-dev.json');
if (!fs.existsSync(serviceAccountPath)) {
    console.error('serviceAccountKey.json not found at', serviceAccountPath);
}

admin.initializeApp({
    credential: admin.credential.cert(serviceAccountPath)
});

const db = admin.firestore();
const auth=admin.auth()
module.exports={admin,db,auth};