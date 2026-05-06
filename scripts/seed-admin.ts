#!/usr/bin/env bun
import { initializeApp, getApps, type App, cert } from 'firebase-admin/app';
import { getFirestore, Firestore } from 'firebase-admin/firestore';
import { readFileSync } from 'fs';
import { join } from 'path';

function getFirebaseApp(): App {
	if (getApps().length === 0) {
		const serviceAccount = JSON.parse(
			readFileSync(
				join(__dirname, '..', 'src', 'lib', 'server', 'keys', 'service-account.json'),
				'utf-8'
			)
		);
		return initializeApp({ credential: cert(serviceAccount) });
	}
	return getApps()[0];
}

function getDb(): Firestore {
	getFirebaseApp();
	return getFirestore();
}

async function hashPassword(password: string): Promise<string> {
	const encoder = new TextEncoder();
	const data = encoder.encode(password);
	const hashBuffer = await crypto.subtle.digest('SHA-256', data);
	const hashArray = Array.from(new Uint8Array(hashBuffer));
	return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function seedAdmin(email: string, password: string, name: string) {
	const db = getDb();
	const passwordHash = await hashPassword(password);

	const adminData = {
		email,
		passwordHash,
		name,
		createdAt: Date.now()
	};

	const docRef = await db.collection('admins').add(adminData);
	console.log(`Admin created: ${email}`);
	console.log(`Document ID: ${docRef.id}`);
}

async function main() {
	const args = process.argv.slice(2);

	if (args.length < 3) {
		console.error('Usage: bun seed-admin.ts <email> <password> <name>');
		process.exit(1);
	}

	const [email, password, name] = args;

	await seedAdmin(email, password, name);
	console.log('Done!');
}

main().catch(console.error);
