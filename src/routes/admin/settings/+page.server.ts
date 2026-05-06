import type { Actions, PageServerLoad } from './$types';
import { redirect } from '@sveltejs/kit';
import { getSettings, saveSettings } from '$lib/server/settings';
import { getDb, getAdminById } from '$lib/server/admin-auth';

export const load: PageServerLoad = async ({ cookies }) => {
	const adminId = cookies.get('admin_id');
	const admin = adminId ? await getAdminById(adminId) : null;

	if (!admin) {
		throw redirect(302, '/admin/login');
	}

	const settings = await getSettings();
	return { settings };
};

export const actions: Actions = {
	default: async ({ request }) => {
		const formData = await request.formData();

		const rulesText = formData.get('rules')?.toString() || '';
		const rules = rulesText
			.split('\n')
			.map((r) => r.trim())
			.filter((r) => r.length > 0);

		const faqs: Array<{ question: string; answer: string }> = [];
		let faqIndex = 0;
		while (formData.has(`faqQuestion${faqIndex}`)) {
			const question = formData.get(`faqQuestion${faqIndex}`)?.toString().trim() || '';
			const answer = formData.get(`faqAnswer${faqIndex}`)?.toString().trim() || '';
			if (question && answer) {
				faqs.push({ question, answer });
			}
			faqIndex++;
		}

		const settings = {
			eventName: formData.get('eventName')?.toString() || '',
			eventTagline: formData.get('eventTagline')?.toString() || '',
			eventStartDate: formData.get('eventStartDate')?.toString() || '',
			eventEndDate: formData.get('eventEndDate')?.toString() || '',
			eventFinaleDate: formData.get('eventFinaleDate')?.toString() || '',
			eventFormat: formData.get('eventFormat')?.toString() || '',
			eventLocation: formData.get('eventLocation')?.toString() || '',
			registrationDeadline: formData.get('registrationDeadline')?.toString() || '',
			maxTeamSize: parseInt(formData.get('maxTeamSize')?.toString() || '4', 10),
			minTeamSize: parseInt(formData.get('minTeamSize')?.toString() || '2', 10),
			prizePool: formData.get('prizePool')?.toString() || '',
			prizeDescriptions: formData.get('prizeDescriptions')?.toString() || '',
			themeDescription: formData.get('themeDescription')?.toString() || '',
			eligibility: formData.get('eligibility')?.toString() || '',
			rules,
			faqs,
			contactEmail: formData.get('contactEmail')?.toString() || '',
			socialLinks: {
				twitter: formData.get('socialTwitter')?.toString() || '',
				instagram: formData.get('socialInstagram')?.toString() || '',
				linkedin: formData.get('socialLinkedin')?.toString() || ''
			}
		};

		await saveSettings(settings);

		return { success: true };
	}
};
