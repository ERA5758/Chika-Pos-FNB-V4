import admin from 'firebase-admin';

// Ensure Firebase Admin SDK is initialized only once.
const hasAdminEnvVars = Boolean(
  process.env.FIREBASE_PROJECT_ID &&
  process.env.FIREBASE_CLIENT_EMAIL &&
  process.env.FIREBASE_PRIVATE_KEY
);

if (!admin.apps.length && hasAdminEnvVars) {
  try {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      }),
      databaseURL: `https://${process.env.FIREBASE_PROJECT_ID}.firebaseio.com`,
    });
  } catch (error) {
    console.error('Firebase admin initialization error', error);
  }
}

const adminAuth = admin.apps.length ? admin.auth() : (null as unknown as admin.auth.Auth);
const adminDb = admin.apps.length ? admin.firestore() : (null as unknown as admin.firestore.Firestore);

export { adminAuth, adminDb, admin };
