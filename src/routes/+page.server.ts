import type { Actions, PageServerLoad } from './$types';
import { fail } from '@sveltejs/kit';
import { PUBLIC_HACKATHON_NAME } from '$env/static/public';
import { getDb, generateReferenceId } from '$lib/server/firebase';
import type { Registration, TeamMember } from '$lib/types';
import { getSettings } from '$lib/server/settings';

export const load: PageServerLoad = async () => {
	const settings = await getSettings();

	let uniqueRoles: string[] = [];
	let uniqueSkills: string[] = [];

	const db = getDb();

	try {
		const registrations = await db.collection('registrations').get();
		const rolesSet = new Set<string>();
		const skillsSet = new Set<string>();
		registrations.forEach((doc) => {
			const data = doc.data() as Registration;
			data.members?.forEach((m) => {
				if (m.role) rolesSet.add(m.role);
				if (m.skills) m.skills.split(',').forEach((s) => skillsSet.add(s.trim()));
			});
		});
		uniqueRoles = Array.from(rolesSet).sort();
		uniqueSkills = Array.from(skillsSet).sort();
	} catch (e) {
		console.error('Error loading registrations:', e);
	}

	return {
		hackathonName: settings.eventName || PUBLIC_HACKATHON_NAME,
		settings,
		uniqueRoles,
		uniqueSkills
	};
};

export const actions: Actions = {
	default: async ({ request }) => {
		const formData = await request.formData();

		const teamName = formData.get('teamName')?.toString().trim() || '';
		const projectIdea = formData.get('projectIdea')?.toString().trim() || undefined;

		const members: TeamMember[] = [];
		let i = 0;
		while (formData.has(`memberFullName${i}`)) {
			const fullName = formData.get(`memberFullName${i}`)?.toString().trim() || '';
			const email = formData.get(`memberEmail${i}`)?.toString().trim() || '';
			const role = formData.get(`memberRole${i}`)?.toString().trim() || '';
			const skills = formData.get(`memberSkills${i}`)?.toString().trim() || '';
			const githubHandle = formData.get(`memberGithub${i}`)?.toString().trim() || undefined;

			if (fullName && email) {
				members.push({ fullName, email, role, skills, githubHandle });
			}
			i++;
		}

		const validationErrors: Record<string, string> = {};
		if (!teamName) validationErrors.teamName = 'Team name is required';
		if (teamName.length < 2) validationErrors.teamName = 'Team name must be at least 2 characters';
		if (members.length < 2)
			validationErrors.members = 'Team must have at least 2 members (you + 1 teammate)';
		if (members.length > 4)
			validationErrors.members = 'Team can have at most 4 members (you + 3 teammates)';

		for (let j = 0; j < members.length; j++) {
			if (!members[j].fullName) validationErrors[`memberFullName${j}`] = 'Full name is required';
			if (!members[j].email) validationErrors[`memberEmail${j}`] = 'Email is required';
			if (members[j].email && !isValidEmail(members[j].email))
				validationErrors[`memberEmail${j}`] = 'Invalid email format';
			if (!members[j].role) validationErrors[`memberRole${j}`] = 'Role is required';
			if (!members[j].skills) validationErrors[`memberSkills${j}`] = 'Skills are required';
		}

		if (Object.keys(validationErrors).length > 0) {
			return fail(400, {
				errors: validationErrors,
				values: { teamName, projectIdea, teamSize: members.length, members }
			});
		}

		const db = getDb();
		const registrationsRef = db.collection('registrations');

		const existingQuery = await registrationsRef.where('teamName', '==', teamName).get();
		if (!existingQuery.empty) {
			return fail(400, {
				errors: { teamName: 'This team name is already registered' },
				values: { teamName, projectIdea, teamSize: members.length, members }
			});
		}

		if (members.length > 0) {
			const emailQuery = await registrationsRef.where('leadEmail', '==', members[0].email).get();
			if (!emailQuery.empty) {
				return fail(400, {
					errors: { memberEmail0: 'This email is already registered' },
					values: { teamName, projectIdea, teamSize: members.length, members }
				});
			}
		}

		const referenceId = generateReferenceId();
		const registration = {
			teamName,
			projectIdea,
			teamSize: members.length,
			members,
			leadEmail: members[0].email,
			submittedAt: Date.now(),
			referenceId
		};

		await registrationsRef.add(registration as any);

		return { success: true, referenceId };
	}
};

function isValidEmail(email: string): boolean {
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	return emailRegex.test(email);
}
