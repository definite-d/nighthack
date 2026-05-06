import type { RequestHandler } from './$types';
import { getDb } from '$lib/server/firebase';
import type { Registration } from '$lib/types';
import { Firestore } from 'firebase-admin/firestore';

export const GET: RequestHandler = async () => {
	const db = getDb() as Firestore;
	const registrationsRef = db.collection('registrations');

	const allDocs = await registrationsRef.orderBy('submittedAt', 'desc').get();
	const registrations: Registration[] = allDocs.docs.map(
		(doc) =>
			({
				id: doc.id,
				...doc.data()
			}) as Registration
	);

	const headers = [
		'Reference ID',
		'Team Name',
		'Lead Email',
		'Team Size',
		'Project Idea',
		'Status',
		'Submitted At'
	];

	const rows = registrations.map((reg) =>
		[
			reg.referenceId,
			`"${reg.teamName.replace(/"/g, '""')}"`,
			reg.leadEmail,
			reg.teamSize.toString(),
			`"${(reg.projectIdea || '').replace(/"/g, '""')}"`,
			reg.status,
			new Date(reg.submittedAt).toISOString()
		].join(',')
	);

	const csv = [headers.join(','), ...rows].join('\n');

	return new Response(csv, {
		headers: {
			'Content-Type': 'text/csv',
			'Content-Disposition': `attachment; filename="registrations-${new Date().toISOString().split('T')[0]}.csv"`
		}
	});
};
