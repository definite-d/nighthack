<script lang="ts">
	import { fade, fly } from 'svelte/transition';
	import { onMount } from 'svelte';
	import type { ActionData } from './$types';
	import type { HackathonSettings } from '$lib/types';
	import { enhance } from '$app/forms';
	import { theme } from '$lib/stores/theme';
	import Logo from '$lib/components/Logo.svelte';

	let { data, form } = $props<{
		data: { hackathonName: string; settings: HackathonSettings };
		form: ActionData;
	}>();

	const settings = $derived(data.settings);
	const brandColors = {
		primary: '#ff8f3b',
		secondary: '#ed1a35',
		highlight: '#f7ae0d',
		tertiary: '#4c6971'
	};

	function formatDateRange(start: string, end: string): string {
		if (!start || !end) return 'TBD';
		const startDate = new Date(start);
		const endDate = new Date(end);
		const startMonth = startDate.toLocaleString('default', { month: 'short' });
		const endMonth = endDate.toLocaleString('default', { month: 'short' });
		if (startMonth === endMonth) {
			return `${startDate.getDate()}-${endDate.getDate()} ${startMonth} ${startDate.getFullYear()}`;
		}
		return `${startDate.getDate()} ${startMonth} - ${endDate.getDate()} ${endMonth} ${startDate.getFullYear()}`;
	}

	function formatFinaleDate(date: string): string {
		if (!date) return 'TBD';
		return new Date(date).toLocaleDateString('en-US', {
			month: 'long',
			day: 'numeric',
			year: 'numeric'
		});
	}

	function formatDeadline(date: string): string {
		if (!date) return 'TBD';
		return new Date(date)
			.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
			.toUpperCase();
	}

	let currentStep = $state(1);
	let direction = $state(1);
	let formSaved = $state(false);
	let fieldErrors = $state<Record<string, string>>({});
	let submitting = $state(false);
	let mouseX = $state(0);
	let mouseY = $state(0);
	let windowWidth = $state(0);
	let windowHeight = $state(0);

	let fData = $state({
		teamName: '',
		projectIdea: '',
		members: [
			{ fullName: '', email: '', role: '', skills: '', github: '' },
			{ fullName: '', email: '', role: '', skills: '', github: '' }
		]
	});

	$effect(() => {
		if (form?.values && !formSaved) {
			if (form.values.teamName) fData.teamName = form.values.teamName;
			if (form.values.projectIdea) fData.projectIdea = form.values.projectIdea;
			if (form.values.members?.length) {
				fData.members = form.values.members.map((m: any) => ({
					fullName: m.fullName || '',
					email: m.email || '',
					role: m.role || '',
					skills: m.skills || '',
					github: m.githubHandle || ''
				}));
				while (fData.members.length < 2) {
					fData.members.push({ fullName: '', email: '', role: '', skills: '', github: '' });
				}
			}
		}
	});

	onMount(() => {
		windowWidth = window.innerWidth;
		windowHeight = window.innerHeight;
		window.addEventListener('resize', () => {
			windowWidth = window.innerWidth;
			windowHeight = window.innerHeight;
		});
	});

	function addMember() {
		if (fData.members.length < (settings?.maxTeamSize || 4)) {
			fData.members.push({ fullName: '', email: '', role: '', skills: '', github: '' });
		}
	}

	function removeMember(index: number) {
		if (fData.members.length > (settings?.minTeamSize || 2)) {
			fData.members.splice(index, 1);
		}
	}

	function validateCurrentStep(): boolean {
		fieldErrors = {};
		if (currentStep === 1) {
			if (!fData.teamName) fieldErrors.teamName = 'Team name is required';
			else if (fData.teamName.length < 2)
				fieldErrors.teamName = 'Team name must be at least 2 characters';
		}
		if (currentStep === 2) {
			const leadName = fData.members[0]?.fullName || '';
			const leadEmail = fData.members[0]?.email || '';
			const leadRole = fData.members[0]?.role || '';
			const leadSkills = fData.members[0]?.skills || '';
			if (!leadName) fieldErrors['memberFullName0'] = 'Full name is required';
			if (!leadEmail) fieldErrors['memberEmail0'] = 'Email is required';
			else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(leadEmail))
				fieldErrors['memberEmail0'] = 'Invalid email';
			if (!leadRole) fieldErrors['memberRole0'] = 'Role is required';
			if (!leadSkills) fieldErrors['memberSkills0'] = 'Skills are required';
		}
		if (currentStep === 3) {
			fData.members.slice(1).forEach((_, i) => {
				const idx = i + 1;
				const member = fData.members[idx];
				if (!member?.fullName) fieldErrors[`memberFullName${idx}`] = 'Full name is required';
				if (!member?.email) fieldErrors[`memberEmail${idx}`] = 'Email is required';
				else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(member.email))
					fieldErrors[`memberEmail${idx}`] = 'Invalid email';
				if (!member?.role) fieldErrors[`memberRole${idx}`] = 'Role is required';
				if (!member?.skills) fieldErrors[`memberSkills${idx}`] = 'Skills are required';
			});
		}
		return Object.keys(fieldErrors).length === 0;
	}

	function handleKeydown(e: KeyboardEvent) {
		if (e.ctrlKey && e.key === 'Enter') {
			const formEl = document.querySelector('form') as HTMLFormElement;
			formEl?.requestSubmit();
		}
	}

	function getError(field: string): string {
		const fe = fieldErrors[field];
		if (fe) return fe;
		if (form?.errors) return form.errors[field] || '';
		return '';
	}
</script>

<svelte:head>
	<title>Register - {data.hackathonName}</title>
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap"
		rel="stylesheet"
	/>
</svelte:head>

<div
	class="bg-[var(--bg-primary)] min-h-screen text-[var(--fg-primary)]"
	onkeydown={handleKeydown}
	onmousemove={(e) => {
		mouseX = e.clientX;
		mouseY = e.clientY;
	}}
	role="presentation"
>
	<div class="fixed inset-0 pointer-events-none">
		<div
			class="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] to-[var(--bg-primary)] from-[var(--bg-accent)] via-[var(--bg-primary)]"
		></div>
		<div
			class="absolute opacity-20 blur-[128px] rounded-full w-96 h-96 transition-transform duration-300 ease-out"
			style="background-color: {brandColors.primary}; transform: translate({mouseX * 0.1 - 100}px, {mouseY * 0.1 - 100}px);"
		></div>
		<div
			class="absolute opacity-20 blur-[128px] rounded-full w-96 h-96 transition-transform duration-300 ease-out"
			style="background-color: {brandColors.secondary}; transform: translate({mouseX * -0.05 + windowWidth - 300}px, {mouseY * -0.05 + windowHeight - 300}px);"
		></div>
	</div>

	<header class="z-10 relative flex justify-between items-center px-6 lg:px-12 py-5">
		<div class="flex items-center gap-3">
			<img src="/logo.png" alt="Logo" class="w-auto h-12" style="object-fit: contain;" />
			<div class="flex flex-col">
				<span class="font-bold text-2xl tracking-tight"
				>{settings?.eventName || data.hackathonName}</span
			>
				<span class="text-[var(--fg-muted)] text-base">by Inventors Community</span>
			</div>
		</div>
		<div class="flex items-center gap-4">
			<div class="font-bold text-base tracking-widest" style="color: {brandColors.primary}">
				<span
					class="inline-block mr-2 rounded-full w-2 h-2 align-middle animate-pulse"
					style="background-color: {brandColors.primary}"
				></span>
				OPEN UNTIL {formatDeadline(settings?.registrationDeadline || '')}
			</div>
			<button
				onclick={() => theme.toggle()}
				class="hover:bg-[var(--bg-secondary)] p-2 rounded-lg transition-colors"
				aria-label="Toggle theme"
			>
				{#if $theme === 'dark'}
					<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"
						><path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
						/></svg
					>
				{:else}
					<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"
						><path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
						/></svg
					>
				{/if}
			</button>
		</div>
	</header>

	<main class="z-10 relative mx-auto px-6 py-10 lg:py-20 max-w-4xl">
		{#if form?.success}
			<div in:fade={{ duration: 500 }} class="text-center">
				<div
					class="inline-flex justify-center items-center mb-8 rounded-full w-24 h-24 animate-pulse"
					style="background: linear-gradient(135deg, {brandColors.primary}, {brandColors.secondary})"
				>
					<svg class="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"
						><path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M5 13l4 4L19 7"
						/></svg
					>
				</div>
				<h1 class="mb-6 font-bold text-5xl lg:text-7xl">You're In!</h1>
				<p class="mb-8 text-[var(--fg-muted)] text-base">
					Your team has been registered for {data.hackathonName}
				</p>
				<div
					class="inline-block bg-[var(--bg-secondary)] px-10 py-6 border border-[var(--border)] rounded-2xl"
				>
					<p class="mb-2 text-[var(--fg-muted)] text-base uppercase tracking-widest">
						Reference ID
					</p>
					<p class="font-bold text-base" style="color: {brandColors.primary}">{form.referenceId}</p>
				</div>
				<p class="mt-8 text-[var(--fg-muted)] text-base">Check your email for confirmation details</p>
			</div>
		{:else}
			<div class="mb-12 lg:mb-24 text-center">
				<div
					in:fly={{ y: 20, duration: 600, delay: 100 }}
					class="inline-flex items-center gap-2 bg-[var(--bg-secondary)] mb-6 px-5 py-3 border border-[var(--border)] rounded-full text-[var(--fg-muted)] text-base"
				>
					<span class="rounded-full w-2 h-2" style="background-color: {brandColors.primary}"></span>
					{settings?.eventFormat || 'Online Hackathon + Physical Finale'} on {formatFinaleDate(
						settings?.eventFinaleDate || ''
					)}
				</div>
				<h1
					in:fly={{ y: 20, duration: 600, delay: 200 }}
					class="mb-6 font-bold text-5xl lg:text-7xl"
				>
					<span class="text-[var(--fg-muted)]"
						>{settings?.eventTagline?.split(' ').slice(0, 2).join(' ') || 'Build Something'}</span
					>
					<br />
					<span
						style="background: linear-gradient(135deg, {brandColors.primary}, {brandColors.highlight}, {brandColors.secondary}); -webkit-background-clip: text; -webkit-text-fill-color: transparent;"
					>
						{settings?.eventTagline?.split(' ').slice(2).join(' ') || 'Extraordinary'}
					</span>
				</h1>
				<p
					in:fly={{ y: 20, duration: 600, delay: 300 }}
					class="mx-auto max-w-xl text-[var(--fg-muted)] text-base"
				>
					{settings?.themeDescription ||
						'Join fellow Inventors for 24 hours of coding, creativity, and competition. Bring your ideas to life and compete for amazing prizes.'}
				</p>
			</div>

			<div
				in:fly={{ y: 20, duration: 600, delay: 400 }}
				class="gap-6 grid grid-cols-1 md:grid-cols-3 mb-12"
			>
				<div class="group relative">
					<div
						class="absolute inset-0 opacity-0 group-hover:opacity-100 blur-xl rounded-xl transition-opacity duration-500"
						style="background: linear-gradient(to right, {brandColors.primary}20, {brandColors.secondary}20)"
					></div>
					<div
						class="relative bg-[var(--bg-secondary)] p-6 border border-[var(--border)] hover:border-[var(--border-focus)] rounded-xl transition-colors"
					>
						<div class="flex items-center gap-3 mb-3">
							<div
								class="flex justify-center items-center rounded-lg w-10 h-10"
								style="background-color: {brandColors.primary}20"
							>
								<svg
									class="w-5 h-5"
									style="color: {brandColors.primary}"
									fill="none"
									viewBox="0 0 24 24"
									stroke="currentColor"
									><path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
									/></svg
								>
							</div>
							<h3 class="font-bold text-lg uppercase">Date</h3>
						</div>
						<p class="font-bold text-xl">
							{formatDateRange(settings?.eventStartDate || '', settings?.eventEndDate || '')}
						</p>
					</div>
				</div>
				<div class="group relative">
					<div
						class="absolute inset-0 opacity-0 group-hover:opacity-100 blur-xl rounded-xl transition-opacity duration-500"
						style="background: linear-gradient(to right, {brandColors.secondary}20, {brandColors.primary}20)"
					></div>
					<div
						class="relative bg-[var(--bg-secondary)] p-6 border border-[var(--border)] hover:border-[var(--border-focus)] rounded-xl transition-colors"
					>
						<div class="flex items-center gap-3 mb-3">
							<div
								class="flex justify-center items-center rounded-lg w-10 h-10"
								style="background-color: #ed1a3520"
							>
								<svg
									class="w-5 h-5"
									style="color: #ed1a35"
									fill="none"
									viewBox="0 0 24 24"
									stroke="currentColor"
									><path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
									/></svg
								>
							</div>
							<h3 class="font-bold text-base uppercase">Format</h3>
						</div>
						<p class="font-bold text-xl">
							{settings?.eventFormat || 'Online Hackathon + Physical Finale'}
						</p>
					</div>
				</div>
				<div class="group relative">
					<div
						class="absolute inset-0 opacity-0 group-hover:opacity-100 blur-xl rounded-xl transition-opacity duration-500"
						style="background: linear-gradient(to right, {brandColors.highlight}20, {brandColors.tertiary}20)"
					></div>
					<div
						class="relative bg-[var(--bg-secondary)] p-6 border border-[var(--border)] hover:border-[var(--border-focus)] rounded-xl transition-colors"
					>
						<div class="flex items-center gap-3 mb-3">
							<div
								class="flex justify-center items-center rounded-lg w-10 h-10"
								style="background-color: #f7ae0d20"
							>
								<svg
									class="w-5 h-5"
									style="color: #f7ae0d"
									fill="none"
									viewBox="0 0 24 24"
									stroke="currentColor"
									><path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
									/></svg
								>
							</div>
							<h3 class="font-bold text-base uppercase">Prize</h3>
						</div>
						<p class="font-bold text-xl">{settings?.prizePool || '₦150,000+'}</p>
					</div>
				</div>
			</div>

			<div class="flex items-center gap-4 mb-12">
				<div
					class="flex-1 bg-gradient-to-r from-transparent via-[var(--border)] to-transparent h-px"
				></div>
				<span class="font-bold text-[var(--fg-muted)] text-base tracking-widest"
				>REGISTER YOUR TEAM</span
				>
				<div
					class="flex-1 bg-gradient-to-r from-transparent via-[var(--border)] to-transparent h-px"
				></div>
			</div>

			<div class="relative">
				<div class="flex justify-center items-center gap-0 mb-8">
					{#each [1, 2, 3] as step}
						<div
							class="flex justify-center items-center rounded-full w-10 h-10 font-bold text-base transition-all duration-300 cursor-pointer"
							style={currentStep >= step
								? `background-color: ${brandColors.primary}`
								: `background-color: var(--bg-secondary)`}
							role="button"
							tabindex="0"
							onkeydown={(e) => {
								if (e.key === 'Enter' || e.key === ' ') {
									if (step > currentStep ? validateCurrentStep() : true) {
										currentStep = step;
										direction = step > currentStep ? 1 : -1;
									}
								}
							}}
							onclick={() => {
								if (step > currentStep ? validateCurrentStep() : true) {
									currentStep = step;
									direction = step > currentStep ? 1 : -1;
								}
							}}
						>
							{step}
						</div>
						{#if step < 3}
							<div
								class="w-10 h-1 transition-all duration-300"
								style={currentStep > step
									? `background-color: ${brandColors.primary}`
									: `background-color: var(--border)`}
							></div>
						{/if}
					{/each}
				</div>

				<form
					method="POST"
					onsubmit={(e) => {
						if (currentStep === 1) {
							e.preventDefault();
							if (validateCurrentStep()) {
								currentStep = 2;
								direction = 1;
							}
						} else if (currentStep === 2) {
							e.preventDefault();
							if (validateCurrentStep()) {
								currentStep = 3;
								direction = 1;
							}
						}
					}}
					use:enhance={() => {
						return async ({ submitter, formData, update }) => {
							formData.append('teamName', fData.teamName);
							formData.append('projectIdea', fData.projectIdea);
							fData.members.forEach((member, i) => {
								formData.append(`memberFullName${i}`, member.fullName);
								formData.append(`memberEmail${i}`, member.email);
								formData.append(`memberRole${i}`, member.role);
								formData.append(`memberSkills${i}`, member.skills);
								formData.append(`memberGithub${i}`, member.github);
							});
							formSaved = true;
							submitting = true;
							await update();
							submitting = false;
						};
					}}
					class="bg-[var(--bg-secondary)] p-8 border border-[var(--border)] rounded-2xl"
				>
					{#if currentStep === 1}
						<div in:fly={{ x: 100 * direction, duration: 400, delay: 100 }} class="space-y-5">
							<div class="mb-6 text-center">
								<h2 class="font-bold text-2xl">Team Information</h2>
								<p class="text-[var(--fg-muted)] text-base">
									Give your team a name and describe your project
								</p>
							</div>
						<div>
							<label for="teamName" class="block mb-2 font-bold text-base"
								>Team Name <span style="color: {brandColors.primary}">*</span></label
							>
							<input
								type="text"
								name="teamName"
								id="teamName"
								required
								minlength="2"
								bind:value={fData.teamName}
								placeholder="Pied Piper"
								class="bg-[var(--bg-primary)] px-5 py-4 border border-[var(--border)] focus:border-[var(--border-focus)] rounded-xl outline-none w-full placeholder:text-[var(--fg-muted)] text-base transition-colors"
							/>
							{#if getError('teamName')}<p class="mt-2 text-red-500 text-base">
									{getError('teamName')}
								</p>{/if}
						</div>
						<div>
							<label for="projectIdea" class="block mb-2 font-bold text-base"
								>Project Idea <span class="text-[var(--fg-muted)]">(optional)</span></label
							>
							<textarea
								name="projectIdea"
								id="projectIdea"
								rows="3"
								bind:value={fData.projectIdea}
								placeholder="Describe what you plan to build..."
								class="bg-[var(--bg-primary)] px-5 py-4 border border-[var(--border)] focus:border-[var(--border-focus)] rounded-xl outline-none w-full placeholder:text-[var(--fg-muted)] text-base transition-colors"
							></textarea>
						</div>
						<button
							type="button"
							onclick={() => {
								if (validateCurrentStep()) {
									currentStep = 2;
									direction = 1;
								}
							}}
							class="px-10 py-4 rounded-xl w-full font-bold text-white text-base transition-all"
							style="background: linear-gradient(135deg, {brandColors.primary}, {brandColors.secondary})"
						>Continue</button>
					</div>
					{:else if currentStep === 2}
						<div in:fly={{ x: 100 * direction, duration: 400, delay: 100 }} class="space-y-5">
							<div class="mb-6 text-center">
								<h2 class="font-bold text-2xl">Team Lead</h2>
								<p class="text-[var(--fg-muted)] text-base">Your contact and role information</p>
							</div>
							{#each [0] as i}
								<div class="bg-[var(--bg-primary)] p-5 border border-[var(--border)] rounded-xl">
									<p class="mb-3 font-bold text-base" style="color: {brandColors.primary}">
										Team Lead
									</p>
									<div class="gap-4 grid grid-cols-1 md:grid-cols-2">
										<div>
											<label for="memberFullName{i}" class="block mb-2 font-bold text-base"
												>Full Name <span style="color: {brandColors.primary}">*</span></label
											>
											<input
												type="text"
												name="memberFullName{i}"
												id="memberFullName{i}"
												placeholder="Bertram Gilfoyle"
												required
												bind:value={fData.members[i].fullName}
												class="bg-[var(--bg-secondary)] px-5 py-4 border border-[var(--border)] focus:border-[var(--border-focus)] rounded-xl outline-none w-full text-base transition-colors"
											/>
											{#if getError(`memberFullName${i}`)}<p class="mt-1 text-red-500 text-base">
													{getError(`memberFullName${i}`)}
												</p>{/if}
										</div>
										<div>
											<label for="memberEmail{i}" class="block mb-2 font-bold text-base"
												>Email <span style="color: {brandColors.primary}">*</span></label
											>
											<input
												type="email"
												name="memberEmail{i}"
												id="memberEmail{i}"
												placeholder="gilfoyle@piedpiper.com"
												required
												bind:value={fData.members[i].email}
												class="bg-[var(--bg-secondary)] px-5 py-4 border border-[var(--border)] focus:border-[var(--border-focus)] rounded-xl outline-none w-full text-base transition-colors"
											/>
											{#if getError(`memberEmail${i}`)}<p class="mt-1 text-red-500 text-base">
													{getError(`memberEmail${i}`)}
												</p>{/if}
										</div>
										<div>
											<label for="memberRole{i}" class="block mb-2 font-bold text-base"
												>Role <span style="color: {brandColors.primary}">*</span></label
											>
											<input
												type="text"
												name="memberRole{i}"
												id="memberRole{i}"
												required
												bind:value={fData.members[i].role}
												placeholder="e.g. Full-Stack Developer"
												class="bg-[var(--bg-secondary)] px-5 py-4 border border-[var(--border)] focus:border-[var(--border-focus)] rounded-xl outline-none w-full text-base transition-colors"
											/>
											{#if getError(`memberRole${i}`)}<p class="mt-1 text-red-500 text-base">
													{getError(`memberRole${i}`)}
												</p>{/if}
										</div>
										<div>
											<label for="memberSkills{i}" class="block mb-2 font-bold text-base"
												>Skills <span style="color: {brandColors.primary}">*</span></label
											>
											<input
												type="text"
												name="memberSkills{i}"
												id="memberSkills{i}"
												required
												bind:value={fData.members[i].skills}
												placeholder="e.g. React, Node.js, Python"
												class="bg-[var(--bg-secondary)] px-5 py-4 border border-[var(--border)] focus:border-[var(--border-focus)] rounded-xl outline-none w-full text-base transition-colors"
											/>
											{#if getError(`memberSkills${i}`)}<p class="mt-1 text-red-500 text-base">
													{getError(`memberSkills${i}`)}
												</p>{/if}
										</div>
										<div class="md:col-span-2">
											<label for="memberGithub{i}" class="block mb-2 font-bold text-base"
												>GitHub <span class="text-[var(--fg-muted)]">(optional)</span></label
											>
											<input
												type="text"
												name="memberGithub{i}"
												id="memberGithub{i}"
												bind:value={fData.members[i].github}
												placeholder={i === 0 ? 'sonOfAnton' : 'username'}
												class="bg-[var(--bg-secondary)] px-5 py-4 border border-[var(--border)] focus:border-[var(--border-focus)] rounded-xl outline-none w-full text-base transition-colors"
											/>
										</div>
									</div>
								</div>
							{/each}
							<div class="flex gap-4">
								<button
									type="button"
									onclick={() => {
										currentStep = 1;
										direction = -1;
									}}
									class="hover:bg-[var(--bg-primary)] px-10 py-4 border border-[var(--border)] rounded-xl w-1/3 font-bold text-base transition-colors"
								>Back</button>
								<button
									type="button"
									onclick={() => {
										if (validateCurrentStep()) {
											currentStep = 3;
											direction = 1;
										}
									}}
									class="px-10 py-4 rounded-xl w-2/3 font-bold text-white text-base transition-all"
									style="background: linear-gradient(135deg, {brandColors.primary}, {brandColors.secondary})"
								>Continue</button>
							</div>
						</div>
					{:else if currentStep === 3}
						<div in:fly={{ x: 100 * direction, duration: 400, delay: 100 }} class="space-y-5">
							<div class="mb-6 text-center">
								<h2 class="font-bold text-2xl">Add Team Members</h2>
								<p class="text-[var(--fg-muted)] text-base">
									Add {settings?.minTeamSize || 2}-{settings?.maxTeamSize || 4} team members
								</p>
							</div>
							{#each fData.members as member, i}
								<div
									class="relative bg-[var(--bg-primary)] p-5 border border-[var(--border)] rounded-xl"
								>
									{#if i > 1}
										<button
											type="button"
											onclick={() => removeMember(i)}
											class="top-3 right-3 absolute text-red-500 hover:text-red-400 text-base"
											>Remove</button
										>
									{/if}
									<p class="mb-3 font-bold text-base" style="color: {brandColors.primary}">
										Member {i + 1}
									</p>
									<div class="gap-3 grid grid-cols-1 md:grid-cols-2">
										<input
											type="text"
											name="memberFullName{i}"
											id="memberFullName{i}"
											required
											bind:value={fData.members[i].fullName}
											placeholder={i === 0 ? 'Gilfoyle' : 'Full Name'}
											class="bg-[var(--bg-secondary)] px-4 py-3 border border-[var(--border)] focus:border-[var(--border-focus)] rounded-xl outline-none w-full text-base"
										/>
										<input
											type="email"
											name="memberEmail{i}"
											id="memberEmail{i}"
											required
											bind:value={fData.members[i].email}
											placeholder="Email"
											class="bg-[var(--bg-secondary)] px-4 py-3 border border-[var(--border)] focus:border-[var(--border-focus)] rounded-xl outline-none w-full text-base"
										/>
										<input
											type="text"
											name="memberRole{i}"
											id="memberRole{i}"
											required
											bind:value={fData.members[i].role}
											placeholder="Role"
											class="bg-[var(--bg-secondary)] px-4 py-3 border border-[var(--border)] focus:border-[var(--border-focus)] rounded-xl outline-none w-full text-base"
										/>
										<input
											type="text"
											name="memberSkills{i}"
											id="memberSkills{i}"
											required
											bind:value={fData.members[i].skills}
											placeholder="Skills"
											class="bg-[var(--bg-secondary)] px-4 py-3 border border-[var(--border)] focus:border-[var(--border-focus)] rounded-xl outline-none w-full text-base"
										/>
										<input
											type="text"
											name="memberGithub{i}"
											id="memberGithub{i}"
											bind:value={fData.members[i].github}
											placeholder="GitHub (optional)"
											class="md:col-span-2 bg-[var(--bg-secondary)] px-4 py-3 border border-[var(--border)] focus:border-[var(--border-focus)] rounded-xl outline-none w-full text-base"
										/>
									</div>
								</div>
							{/each}
							{#if fData.members.length < (settings?.maxTeamSize || 4)}
								<button
									type="button"
									onclick={addMember}
									class="py-4 border border-[var(--border)] hover:border-[var(--border-focus)] border-dashed rounded-xl w-full text-[var(--fg-muted)] hover:text-[var(--fg-primary)] text-base transition-colors"
									>+ Add Another Member</button
								>
							{/if}
							{#if getError('members')}<p class="text-red-500 text-base">
									{getError('members')}
								</p>{/if}
							<div class="flex gap-4">
								<button
									type="button"
									onclick={() => {
										currentStep = 2;
										direction = -1;
									}}
									class="hover:bg-[var(--bg-primary)] px-10 py-4 border border-[var(--border)] rounded-xl w-1/3 font-bold text-base transition-colors"
								>Back</button>
								<button
									type="submit"
									disabled={submitting}
									class="disabled:opacity-50 px-10 py-4 rounded-xl w-2/3 font-bold text-white text-base transition-all"
									style="background: linear-gradient(135deg, {brandColors.primary}, {brandColors.secondary})"
								>
									{submitting ? 'Registering...' : 'Register Your Team'}
								</button>
							</div>
						</div>
					{/if}
				</form>
			</div>

			{#if settings?.rules && settings.rules.length > 0}
				<div class="mt-16 mb-12">
					<div class="flex items-center gap-4 mb-6">
						<div
							class="flex-1 bg-gradient-to-r from-transparent via-[var(--border)] to-transparent h-px"
						></div>
						<span class="font-bold text-[var(--fg-muted)] text-base tracking-widest">RULES</span>
						<div
							class="flex-1 bg-gradient-to-r from-transparent via-[var(--border)] to-transparent h-px"
						></div>
					</div>
					<div class="bg-[var(--bg-secondary)] p-6 border border-[var(--border)] rounded-xl">
						<ul class="space-y-3">
							{#each settings.rules as rule}
								<li class="flex items-start gap-3">
									<span
										class="block flex-shrink-0 mt-1 rounded-full w-2 h-2"
										style="background-color: {brandColors.primary}"
									></span>
									<span class="text-[var(--fg-primary)]">{rule}</span>
								</li>
							{/each}
						</ul>
					</div>
				</div>
			{/if}

			{#if settings?.faqs && settings.faqs.length > 0}
				<div class="mb-12">
					<div class="flex items-center gap-4 mb-6">
						<div
							class="flex-1 bg-gradient-to-r from-transparent via-[var(--border)] to-transparent h-px"
						></div>
						<span class="font-bold text-[var(--fg-muted)] text-base tracking-widest">FAQ</span>
						<div
							class="flex-1 bg-gradient-to-r from-transparent via-[var(--border)] to-transparent h-px"
						></div>
					</div>
					<div class="gap-4 grid md:grid-cols-2">
						{#each settings.faqs as faq}
							<div class="bg-[var(--bg-secondary)] p-5 border border-[var(--border)] rounded-xl">
								<h3 class="mb-2 font-semibold" style="color: {brandColors.primary}">
									{faq.question}
								</h3>
								<p class="text-[var(--fg-muted)] text-base">{faq.answer}</p>
							</div>
						{/each}
					</div>
				</div>
			{/if}
		{/if}
	</main>

	<footer class="z-10 relative mt-16 border-[var(--border)] border-t">
		<div class="flex justify-between items-center mx-auto px-6 py-6">
			<Logo />
			<div class="flex items-center gap-4">
				<a
					href="/admin"
					class="text-[var(--fg-muted)] hover:text-[var(--fg-primary)] text-base transition-colors"
					>Admin</a
				>
				<span class="text-[var(--fg-muted)] text-base"
					>© {new Date().getFullYear()} Inventors Community. All rights reserved.</span
				>
			</div>
		</div>
	</footer>
</div>

<style>
	:global(:root) {
		--bg-primary: #ffffff;
		--bg-secondary: #f3f4f6;
		--bg-accent: #fef3c7;
		--fg-primary: #111827;
		--fg-muted: #4b5563;
		--border: #d1d5db;
		--border-focus: #9ca3af;
	}
	:global(.dark) {
		--bg-primary: #0a0a0f;
		--bg-secondary: #18181f;
		--bg-accent: #1a1a2e;
		--fg-primary: #f1f5f9;
		--fg-muted: #94a3b8;
		--border: #27272a;
		--border-focus: #3f3f46;
	}
	:global(body) {
		font-family: 'Space Grotesk', system-ui, sans-serif;
		font-weight: 500;
	}
	:global(*) {
		font-weight: 500;
	}
	:global(b),
	:global(strong) {
		font-weight: 700;
	}
	:global(h1),
	:global(h2),
	:global(h3),
	:global(button),
	:global(input) {
		font-weight: 600;
	}
</style>
