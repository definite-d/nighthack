import type { Actions, PageServerLoad } from './$types';
import { fail, redirect } from '@sveltejs/kit';
import { verifyAdminPassword } from '$lib/server/admin-auth';

export const load: PageServerLoad = async () => {
	return {};
};

export const actions: Actions = {
	default: async ({ request, cookies }) => {
		const formData = await request.formData();
		const email = formData.get('email')?.toString().trim() || '';
		const password = formData.get('password')?.toString() || '';

		if (!email || !password) {
			return fail(400, { error: 'Email and password are required' });
		}

		const admin = await verifyAdminPassword(email, password);

		if (!admin) {
			return fail(400, { error: 'Invalid email or password' });
		}

		cookies.set('admin_id', admin.id, {
			path: '/',
			httpOnly: true,
			secure: process.env.NODE_ENV === 'production',
			sameSite: 'lax',
			maxAge: 60 * 60 * 24 * 7
		});

		throw redirect(303, '/admin');
	}
};
