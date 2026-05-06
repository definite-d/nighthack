import { initializeApp, getApps, type App, cert } from 'firebase-admin/app';
import { getFirestore, type Firestore } from 'firebase-admin/firestore';
import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

let app: App | undefined;
let db: Firestore | undefined;

function getFirebaseApp(): App {
	if (!app || getApps().length === 0) {
		const serviceAccount = JSON.parse(
			readFileSync(join(__dirname, 'keys', 'service-account.json'), 'utf-8')
		);
		app = initializeApp({
			credential: cert(serviceAccount)
		});
	}
	return app;
}

export function getDb(): Firestore {
	if (!db) {
		getFirebaseApp();
		db = getFirestore();
	}
	return db;
}

export function generateReferenceId(): string {
	const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
	let result = 'NH-';
	for (let i = 0; i < 6; i++) {
		result += chars.charAt(Math.floor(Math.random() * chars.length));
	}
	return result;
}
