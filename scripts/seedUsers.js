/**
 * scripts/seedUsers.js
 * Create test users and corresponding users/{uid} docs with roles.
 * Usage:
 *  - Place a Firebase service account JSON next to this file named serviceAccountKey.json
 *  - Run: node scripts/seedUsers.js
 */
const admin = require('firebase-admin')
const serviceAccount = require('./serviceAccountKey.json')

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
})

const db = admin.firestore()

async function createUser(email, password, role, displayName) {
  try {
    const userRecord = await admin.auth().createUser({ email, password, displayName })
    await db.collection('users').doc(userRecord.uid).set({ role, displayName, email })
    console.log('Created', email, userRecord.uid)
  } catch (err) {
    console.error('Error creating user', email, err.message || err)
  }
}

async function main() {
  await createUser('client@example.com', 'clientpass', 'client', 'Client User')
  await createUser('agent@example.com', 'agentpass', 'agent', 'Agent User')
  await createUser('admin@example.com', 'adminpass', 'admin', 'Admin User')
  console.log('Seeding complete')
  process.exit(0)
}

main().catch(err => { console.error(err); process.exit(1) })
