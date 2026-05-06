import type { Handle } from '@sveltejs/kit';
import { getAdminFromSession, destroyAdminSession } from '$lib/server/admin-auth';

export const handle: Handle = async ({ event, resolve }) => {
	const cookieHeader = event.request.headers.get('Cookie');
	const admin = await getAdminFromSession(cookieHeader);

	if (event.url.pathname.startsWith('/admin')) {
		if (event.url.pathname === '/admin/login') {
			if (admin) {
				return new Response(null, {
					status: 302,
					headers: { Location: '/admin' }
				});
			}
			return resolve(event);
		}

		if (!admin) {
			return new Response(null, {
				status: 302,
				headers: { Location: '/admin/login' }
			});
		}
	}

	return resolve(event);
};
