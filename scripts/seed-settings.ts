#!/usr/bin/env bun
import { initializeApp, getApps, type App, cert } from 'firebase-admin/app';
import { getFirestore, Firestore, Timestamp } from 'firebase-admin/firestore';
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

interface HackathonSettings {
	eventName: string;
	eventTagline: string;
	eventStartDate: Timestamp;
	eventEndDate: Timestamp;
	eventFinaleDate: Timestamp;
	eventFormat: string;
	eventLocation: string;
	registrationDeadline: Timestamp;
	maxTeamSize: number;
	minTeamSize: number;
	prizePool: string;
	prizeDescriptions: string;
	themeDescription: string;
	eligibility: string;
	rules: string[];
	faqs: Array<{ question: string; answer: string }>;
	contactEmail: string;
	socialLinks: {
		twitter?: string;
		instagram?: string;
		linkedin?: string;
	};
}

function toTimestamp(iso: string): Timestamp {
	return Timestamp.fromDate(new Date(iso));
}

const defaultSettings = {
	eventName: 'NightHack 2026',
	eventTagline: 'Build Something Extraordinary',
	eventStartDate: toTimestamp('2026-05-04T00:00'),
	eventEndDate: toTimestamp('2026-05-09T23:59'),
	eventFinaleDate: toTimestamp('2026-05-16T14:00'),
	eventFormat: 'Online Hackathon + Physical Finale',
	eventLocation: 'Inventors Community',
	registrationDeadline: toTimestamp('2026-05-03T23:59'),
	maxTeamSize: 4,
	minTeamSize: 2,
	prizePool: '₦150,000+',
	prizeDescriptions: 'Cash prizes for top 3 teams, plus swag and mentorship opportunities.',
	themeDescription:
		'AI & Music - Build something extraordinary with artificial intelligence and music technology.',
	eligibility:
		'Open to all Inventors Community members aged 16 and above. Participants under 18 must involve a guardian for prize collection.',
	rules: [
		'Teams must have 2-4 members.',
		'All project work must be completed during the hackathon period.',
		'Each team can submit one project.',
		'Code must be original or properly attributed.',
		'Teams must present their project at the finale',
		'An individual is not allowed to belong to more than one team',
		'Teams with submissions which violate any of these rules will be disqualified.'
	],
	faqs: [
		{
			question: 'Who can participate?',
			answer:
				"Any Inventors Community member aged 16 and above. Teams with members under 18 require the involvement of all such members' legal guardians to claim their prize, should they win."
		},
		{
			question: 'Is there a participation fee?',
			answer: 'No, participation is completely free!'
		},
		{
			question: 'Do I need to bring my own laptop?',
			answer: 'Yes, all development is to occur on your own laptops.'
		},
		{
			question: 'What if I have more questions?',
			answer: 'Email us at admin@inventors.school or DM us on social media.'
		}
	],
	contactEmail: 'admin@inventors.school',
	socialLinks: {
		twitter: 'https://x.com/InventorsNG',
		instagram: 'https://instagram.com/inventorsng',
		linkedin: 'https://linkedin.com/company/inventorsng'
	}
};

async function seedSettings(force = false) {
	const db = getDb();
	const docRef = db.collection('settings').doc('hackathon');
	const doc = await docRef.get();

	if (doc.exists && !force) {
		console.log('Settings already exist. Use --force to overwrite.');
		return;
	}

	await docRef.set(defaultSettings);
	console.log('Settings seeded successfully!');
	console.log(`Document ID: ${docRef.id}`);
}

async function main() {
	const args = process.argv.slice(2);
	const force = args.includes('--force');

	await seedSettings(force);
	console.log('Done!');
}

main().catch(console.error);
