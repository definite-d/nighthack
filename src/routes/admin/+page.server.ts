import type { Actions, PageServerLoad } from './$types';
import { redirect } from '@sveltejs/kit';
import { getDb } from '$lib/server/firebase';
import type { Registration } from '$lib/types';
import { Firestore } from 'firebase-admin/firestore';
import { getAdminById } from '$lib/server/admin-auth';
import { getSettings } from '$lib/server/settings';

export const load: PageServerLoad = async ({ cookies, url }) => {
	const adminId = cookies.get('admin_id');
	const admin = adminId ? await getAdminById(adminId) : null;

	if (!admin) {
		throw redirect(302, '/admin/login');
	}

	const db = getDb() as Firestore;
	const registrationsRef = db.collection('registrations');

	const search = url.searchParams.get('search') || '';
	const page = parseInt(url.searchParams.get('page') || '1', 10);
	const limit = 20;

	let registrations: Registration[] = [];

	if (search) {
		const allDocs = await registrationsRef.get();
		registrations = allDocs.docs.map(
			(doc) =>
				({
					id: doc.id,
					...doc.data()
				}) as Registration
		);

		const searchLower = search.toLowerCase();
		registrations = registrations.filter(
			(r) =>
				r.teamName.toLowerCase().includes(searchLower) ||
				r.leadEmail.toLowerCase().includes(searchLower)
		);
	} else {
		const allDocs = await registrationsRef.orderBy('submittedAt', 'desc').get();
		registrations = allDocs.docs.map(
			(doc) =>
				({
					id: doc.id,
					...doc.data()
				}) as Registration
		);
	}

	const total = registrations.length;
	const totalPages = Math.ceil(total / limit);
	const paginatedRegistrations = registrations.slice((page - 1) * limit, page * limit);

	const stats = {
		total,
		avgTeamSize:
			registrations.length > 0
				? registrations.reduce((sum, r) => sum + r.teamSize, 0) / registrations.length
				: 0
	};

	const dailyCounts = getDailyCounts(registrations);
	const settings = await getSettings();

	return {
		registrations: paginatedRegistrations,
		stats,
		dailyCounts,
		search,
		page,
		totalPages,
		settings
	};
};

export const actions: Actions = {
	logout: async ({ cookies }) => {
		cookies.delete('admin_id', { path: '/' });
		return { success: true };
	}
};

function getDailyCounts(registrations: Registration[]): Array<{ date: string; count: number }> {
	const counts: Record<string, number> = {};

	registrations.forEach((reg) => {
		const date = new Date(reg.submittedAt).toISOString().split('T')[0];
		counts[date] = (counts[date] || 0) + 1;
	});

	return Object.entries(counts)
		.map(([date, count]) => ({ date, count }))
		.sort((a, b) => a.date.localeCompare(b.date));
}
