import { getDb } from './firebase';
import type { HackathonSettings } from '$lib/types';
import { Timestamp } from 'firebase-admin/firestore';

const DATE_FIELDS: (keyof HackathonSettings)[] = [
	'eventStartDate',
	'eventEndDate',
	'eventFinaleDate',
	'registrationDeadline'
];

function toTimestamp(dateStr: string): Timestamp | null {
	if (!dateStr) return null;
	return Timestamp.fromDate(new Date(dateStr));
}

function fromTimestamp(ts: Timestamp | null | undefined): string {
	if (!ts) return '';
	const date = ts.toDate();
	const pad = (n: number) => n.toString().padStart(2, '0');
	return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export async function getSettings(): Promise<HackathonSettings> {
	const db = getDb();
	const settingsDoc = await db.collection('settings').doc('hackathon').get();

	if (!settingsDoc.exists) {
		throw new Error('Settings not found. Run: bun run seed-settings');
	}

	const data = settingsDoc.data()!;
	const settings = {} as HackathonSettings;

	for (const [key, value] of Object.entries(data)) {
		if (DATE_FIELDS.includes(key as keyof HackathonSettings)) {
			(settings as unknown as Record<string, unknown>)[key] = fromTimestamp(value as Timestamp);
		} else {
			(settings as unknown as Record<string, unknown>)[key] = value;
		}
	}

	return settings;
}

export async function saveSettings(settings: HackathonSettings): Promise<void> {
	const db = getDb();
	const data: Record<string, unknown> = { ...settings };

	for (const field of DATE_FIELDS) {
		data[field] = toTimestamp(settings[field] as string);
	}

	await db.collection('settings').doc('hackathon').set(data);
}
