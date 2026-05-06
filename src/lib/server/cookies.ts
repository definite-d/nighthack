export function createCookie(name: string, value: string, maxAgeDays: number = 7): string {
	const maxAge = maxAgeDays * 24 * 60 * 60;
	return `${name}=${value}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${maxAge}`;
}

export function deleteCookie(name: string): string {
	return `${name}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0`;
}
