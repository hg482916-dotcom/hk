import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const storage = getStorage(app);

// Connection Test
import { doc, getDocFromCache, getDocFromServer } from 'firebase/firestore';

async function testConnection() {
  try {
    // Attempting a server-side get to verify connectivity and rules
    await getDocFromServer(doc(db, '_internal_', 'link'));
    console.log("Firestore: Connection established.");
  } catch (error: any) {
    if (error?.message?.includes('the client is offline')) {
      console.error("Firestore: Client is offline. Check configuration.");
    } else if (error?.code !== 'permission-denied') {
      // Permission denied on internal link is expected if rules are working
      console.warn("Firestore Connectivity:", error.message);
    }
  }
}
testConnection();
