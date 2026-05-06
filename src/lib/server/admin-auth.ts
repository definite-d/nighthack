export { getDb } from './firebase';
import { getDb } from './firebase';
import { Firestore } from 'firebase-admin/firestore';
import type { Admin } from './admin';

export async function hashPassword(password: string): Promise<string> {
	const encoder = new TextEncoder();
	const data = encoder.encode(password);
	const hashBuffer = await crypto.subtle.digest('SHA-256', data);
	const hashArray = Array.from(new Uint8Array(hashBuffer));
	return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function verifyAdminPassword(email: string, password: string): Promise<Admin | null> {
	const db = getDb() as Firestore;
	const adminDoc = await db.collection('admins').where('email', '==', email).limit(1).get();

	if (adminDoc.empty) return null;

	const doc = adminDoc.docs[0];
	const admin = { id: doc.id, ...doc.data() } as Admin;
	const passwordHash = await hashPassword(password);

	if (admin.passwordHash !== passwordHash) return null;

	return admin;
}

export async function getAdminById(id: string): Promise<Admin | null> {
	const db = getDb() as Firestore;
	const doc = await db.collection('admins').doc(id).get();

	if (!doc.exists) return null;

	return { id: doc.id, ...doc.data() } as Admin;
}

export async function getAdminFromSession(cookieHeader: string | null): Promise<Admin | null> {
	if (!cookieHeader) return null;

	const cookies = Object.fromEntries(cookieHeader.split('; ').map((c) => c.split('=')));
	const adminId = cookies['admin_id'];

	if (!adminId) return null;

	return getAdminById(adminId);
}

export function destroyAdminSession(): string {
	return 'admin_id=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0';
}
