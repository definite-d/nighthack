export interface TeamMember {
	fullName: string;
	email: string;
	role: string;
	skills: string;
	githubHandle?: string;
}

export interface Registration {
	id: string;
	teamName: string;
	projectIdea?: string;
	teamSize: number;
	members: TeamMember[];
	leadEmail: string;
	submittedAt: ReturnType<typeof Date.prototype.getTime>;
	referenceId: string;
}

export interface HackathonSettings {
	eventName: string;
	eventTagline: string;
	eventStartDate: string;
	eventEndDate: string;
	eventFinaleDate: string;
	eventFormat: string;
	eventLocation: string;
	registrationDeadline: string;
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

export interface RegistrationFormData {
	teamName: string;
	projectIdea?: string;
	teamSize: number;
	members: TeamMemberFormData[];
}

export interface TeamMemberFormData {
	fullName: string;
	email: string;
	role: string;
	skills: string;
	dietaryRestrictions?: string;
	githubHandle?: string;
}

export interface AdminSession {
	adminId: string;
	createdAt: number;
}
