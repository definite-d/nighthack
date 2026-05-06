<script lang="ts">
	import type { PageData, ActionData } from './$types';
	import { enhance } from '$app/forms';
	import { invalidateAll } from '$app/navigation';
	import { theme } from '$lib/stores/theme';

	let { data, form } = $props<{ data: PageData; form: ActionData }>();

	const brandColors = {
		primary: '#ff8f3b',
		secondary: '#ed1a35'
	};
</script>

<svelte:head>
	<title>Settings - Admin | {PUBLIC_HACKATHON_NAME}</title>
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap"
		rel="stylesheet"
	/>
</svelte:head>

<div class="bg-[var(--bg-primary)] min-h-screen text-[var(--fg-primary)]">
	<header class="border-[var(--border)] border-b">
		<div class="flex justify-between items-center mx-auto px-4 py-4 max-w-4xl">
			<h1 class="font-bold text-xl">Hackathon Settings</h1>
			<div class="flex items-center gap-3">
				<button
					onclick={() => theme.toggle()}
					class="hover:bg-[var(--bg-secondary)] p-2 rounded-lg transition-colors"
					aria-label="Toggle theme"
				>
					{#if $theme === 'dark'}
						<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
							/>
						</svg>
					{:else}
						<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
							/>
						</svg>
					{/if}
				</button>
				<a href="/admin" class="text-[var(--fg-muted)] hover:text-[var(--fg-primary)] text-sm"
					>← Dashboard</a
				>
			</div>
		</div>
	</header>

	<main class="mx-auto px-4 py-6 max-w-4xl">
		{#if form?.success}
			<div
				class="bg-green-500/10 mb-6 px-4 py-3 border border-green-500/20 rounded-lg text-green-400"
			>
				Settings saved successfully!
			</div>
		{/if}

		<form
			method="POST"
			use:enhance={() => {
				return async ({ result }) => {
					if (result.type === 'redirect') {
						window.location.href = result.location;
					} else {
						await invalidateAll();
					}
				};
			}}
			class="space-y-6"
		>
			<div class="bg-[var(--bg-secondary)] p-5 border border-[var(--border)] rounded-xl">
				<h2 class="mb-4 font-semibold text-lg" style="color: {brandColors.primary}">
					Event Details
				</h2>
				<div class="gap-4 grid sm:grid-cols-2">
					<div>
						<label for="eventName" class="block mb-1 font-medium text-sm">Event Name</label>
						<input
							type="text"
							name="eventName"
							id="eventName"
							value={data.settings.eventName}
							class="bg-[var(--bg-primary)] px-4 py-3 border border-[var(--border)] focus:border-[var(--border-focus)] rounded-lg outline-none w-full text-[var(--fg-primary)]"
						/>
					</div>
					<div>
						<label for="eventTagline" class="block mb-1 font-medium text-sm">Tagline</label>
						<input
							type="text"
							name="eventTagline"
							id="eventTagline"
							value={data.settings.eventTagline}
							class="bg-[var(--bg-primary)] px-4 py-3 border border-[var(--border)] focus:border-[var(--border-focus)] rounded-lg outline-none w-full text-[var(--fg-primary)]"
						/>
					</div>
					<div>
						<label for="eventFormat" class="block mb-1 font-medium text-sm">Format</label>
						<input
							type="text"
							name="eventFormat"
							id="eventFormat"
							value={data.settings.eventFormat}
							class="bg-[var(--bg-primary)] px-4 py-3 border border-[var(--border)] focus:border-[var(--border-focus)] rounded-lg outline-none w-full text-[var(--fg-primary)]"
						/>
					</div>
					<div>
						<label for="eventLocation" class="block mb-1 font-medium text-sm">Location</label>
						<input
							type="text"
							name="eventLocation"
							id="eventLocation"
							value={data.settings.eventLocation}
							class="bg-[var(--bg-primary)] px-4 py-3 border border-[var(--border)] focus:border-[var(--border-focus)] rounded-lg outline-none w-full text-[var(--fg-primary)]"
						/>
					</div>
					<div>
						<label for="eventStartDate" class="block mb-1 font-medium text-sm">Start Date</label>
						<input
							type="datetime-local"
							name="eventStartDate"
							id="eventStartDate"
							value={data.settings.eventStartDate}
							class="bg-[var(--bg-primary)] px-4 py-3 border border-[var(--border)] focus:border-[var(--border-focus)] rounded-lg outline-none w-full text-[var(--fg-primary)]"
						/>
					</div>
					<div>
						<label for="eventEndDate" class="block mb-1 font-medium text-sm">End Date</label>
						<input
							type="datetime-local"
							name="eventEndDate"
							id="eventEndDate"
							value={data.settings.eventEndDate}
							class="bg-[var(--bg-primary)] px-4 py-3 border border-[var(--border)] focus:border-[var(--border-focus)] rounded-lg outline-none w-full text-[var(--fg-primary)]"
						/>
					</div>
					<div>
						<label for="eventFinaleDate" class="block mb-1 font-medium text-sm">Finale Date</label>
						<input
							type="datetime-local"
							name="eventFinaleDate"
							id="eventFinaleDate"
							value={data.settings.eventFinaleDate}
							class="bg-[var(--bg-primary)] px-4 py-3 border border-[var(--border)] focus:border-[var(--border-focus)] rounded-lg outline-none w-full text-[var(--fg-primary)]"
						/>
					</div>
					<div>
						<label for="registrationDeadline" class="block mb-1 font-medium text-sm"
							>Registration Deadline</label
						>
						<input
							type="datetime-local"
							name="registrationDeadline"
							id="registrationDeadline"
							value={data.settings.registrationDeadline}
							class="bg-[var(--bg-primary)] px-4 py-3 border border-[var(--border)] focus:border-[var(--border-focus)] rounded-lg outline-none w-full text-[var(--fg-primary)]"
						/>
					</div>
				</div>
			</div>

			<div class="bg-[var(--bg-secondary)] p-5 border border-[var(--border)] rounded-xl">
				<h2 class="mb-4 font-semibold text-lg" style="color: {brandColors.primary}">
					Team Settings
				</h2>
				<div class="gap-4 grid sm:grid-cols-2">
					<div>
						<label for="minTeamSize" class="block mb-1 font-medium text-sm">Minimum Team Size</label
						>
						<input
							type="number"
							name="minTeamSize"
							id="minTeamSize"
							min="1"
							max="4"
							value={data.settings.minTeamSize}
							class="bg-[var(--bg-primary)] px-4 py-3 border border-[var(--border)] focus:border-[var(--border-focus)] rounded-lg outline-none w-full text-[var(--fg-primary)]"
						/>
					</div>
					<div>
						<label for="maxTeamSize" class="block mb-1 font-medium text-sm">Maximum Team Size</label
						>
						<input
							type="number"
							name="maxTeamSize"
							id="maxTeamSize"
							min="2"
							max="10"
							value={data.settings.maxTeamSize}
							class="bg-[var(--bg-primary)] px-4 py-3 border border-[var(--border)] focus:border-[var(--border-focus)] rounded-lg outline-none w-full text-[var(--fg-primary)]"
						/>
					</div>
				</div>
			</div>

			<div class="bg-[var(--bg-secondary)] p-5 border border-[var(--border)] rounded-xl">
				<h2 class="mb-4 font-semibold text-lg uppercase" style="color: {brandColors.primary}">
					Prize
				</h2>
				<div class="gap-4 grid">
					<div>
						<label for="prizePool" class="block mb-1 font-medium text-sm">Prize Pool</label>
						<input
							type="text"
							name="prizePool"
							id="prizePool"
							value={data.settings.prizePool}
							placeholder="e.g. ₦150,000+"
							class="bg-[var(--bg-primary)] px-4 py-3 border border-[var(--border)] focus:border-[var(--border-focus)] rounded-lg outline-none w-full text-[var(--fg-primary)]"
						/>
					</div>
					<div>
						<label for="prizeDescriptions" class="block mb-1 font-medium text-sm"
							>Prize Descriptions</label
						>
						<textarea
							name="prizeDescriptions"
							id="prizeDescriptions"
							rows="3"
							class="bg-[var(--bg-primary)] px-4 py-3 border border-[var(--border)] focus:border-[var(--border-focus)] rounded-lg outline-none w-full text-[var(--fg-primary)]"
							>{data.settings.prizeDescriptions}</textarea
						>
					</div>
				</div>
			</div>

			<div class="bg-[var(--bg-secondary)] p-5 border border-[var(--border)] rounded-xl">
				<h2 class="mb-4 font-semibold text-lg" style="color: {brandColors.primary}">
					Theme & Eligibility
				</h2>
				<div class="gap-4 grid">
					<div>
						<label for="themeDescription" class="block mb-1 font-medium text-sm"
							>Theme Description</label
						>
						<textarea
							name="themeDescription"
							id="themeDescription"
							rows="2"
							class="bg-[var(--bg-primary)] px-4 py-3 border border-[var(--border)] focus:border-[var(--border-focus)] rounded-lg outline-none w-full text-[var(--fg-primary)]"
							>{data.settings.themeDescription}</textarea
						>
					</div>
					<div>
						<label for="eligibility" class="block mb-1 font-medium text-sm">Eligibility</label>
						<textarea
							name="eligibility"
							id="eligibility"
							rows="2"
							class="bg-[var(--bg-primary)] px-4 py-3 border border-[var(--border)] focus:border-[var(--border-focus)] rounded-lg outline-none w-full text-[var(--fg-primary)]"
							>{data.settings.eligibility}</textarea
						>
					</div>
					<div>
						<label for="rules" class="block mb-1 font-medium text-sm">Rules (one per line)</label>
						<textarea
							name="rules"
							id="rules"
							rows="5"
							placeholder="Enter each rule on a new line"
							class="bg-[var(--bg-primary)] px-4 py-3 border border-[var(--border)] focus:border-[var(--border-focus)] rounded-lg outline-none w-full text-[var(--fg-primary)]"
							>{Array.isArray(data.settings.rules)
								? data.settings.rules.join('\n')
								: data.settings.rules}</textarea
						>
					</div>
				</div>
			</div>

			<div class="bg-[var(--bg-secondary)] p-5 border border-[var(--border)] rounded-xl">
				<h2 class="mb-4 font-semibold text-lg" style="color: {brandColors.primary}">FAQs</h2>
				<div class="space-y-4">
					{#each data.settings.faqs || [] as faq, i}
						<div class="bg-[var(--bg-primary)] p-4 border border-[var(--border)] rounded-lg">
							<div class="flex justify-between items-start mb-3">
								<span class="font-medium text-[var(--fg-muted)] text-sm">FAQ {i + 1}</span>
							</div>
							<div class="gap-3 grid">
								<input
									type="text"
									name="faqQuestion{i}"
									id="faqQuestion{i}"
									placeholder="Question"
									value={faq.question}
									class="bg-[var(--bg-secondary)] px-3 py-2 border border-[var(--border)] focus:border-[var(--border-focus)] rounded-lg outline-none w-full text-[var(--fg-primary)] text-sm"
								/>
								<textarea
									name="faqAnswer{i}"
									id="faqAnswer{i}"
									rows="2"
									placeholder="Answer"
									class="bg-[var(--bg-secondary)] px-3 py-2 border border-[var(--border)] focus:border-[var(--border-focus)] rounded-lg outline-none w-full text-[var(--fg-primary)] text-sm"
									>{faq.answer}</textarea
								>
							</div>
						</div>
					{/each}
					{#if !data.settings.faqs?.length}
						<p class="text-[var(--fg-muted)] text-sm">No FAQs configured.</p>
					{/if}
				</div>
			</div>

			<div class="bg-[var(--bg-secondary)] p-5 border border-[var(--border)] rounded-xl">
				<h2 class="mb-4 font-semibold text-lg" style="color: {brandColors.primary}">
					Contact & Social
				</h2>
				<div class="gap-4 grid">
					<div>
						<label for="contactEmail" class="block mb-1 font-medium text-sm">Contact Email</label>
						<input
							type="email"
							name="contactEmail"
							id="contactEmail"
							value={data.settings.contactEmail}
							class="bg-[var(--bg-primary)] px-4 py-3 border border-[var(--border)] focus:border-[var(--border-focus)] rounded-lg outline-none w-full text-[var(--fg-primary)]"
						/>
					</div>
					<div class="gap-4 grid sm:grid-cols-3">
						<div>
							<label for="socialTwitter" class="block mb-1 font-medium text-sm">Twitter/X</label>
							<input
								type="text"
								name="socialTwitter"
								id="socialTwitter"
								value={data.settings.socialLinks?.twitter || ''}
								placeholder="@username"
								class="bg-[var(--bg-primary)] px-4 py-3 border border-[var(--border)] focus:border-[var(--border-focus)] rounded-lg outline-none w-full text-[var(--fg-primary)]"
							/>
						</div>
						<div>
							<label for="socialInstagram" class="block mb-1 font-medium text-sm">Instagram</label>
							<input
								type="text"
								name="socialInstagram"
								id="socialInstagram"
								value={data.settings.socialLinks?.instagram || ''}
								placeholder="@username"
								class="bg-[var(--bg-primary)] px-4 py-3 border border-[var(--border)] focus:border-[var(--border-focus)] rounded-lg outline-none w-full text-[var(--fg-primary)]"
							/>
						</div>
						<div>
							<label for="socialLinkedin" class="block mb-1 font-medium text-sm">LinkedIn</label>
							<input
								type="text"
								name="socialLinkedin"
								id="socialLinkedin"
								value={data.settings.socialLinks?.linkedin || ''}
								placeholder="Company name"
								class="bg-[var(--bg-primary)] px-4 py-3 border border-[var(--border)] focus:border-[var(--border-focus)] rounded-lg outline-none w-full text-[var(--fg-primary)]"
							/>
						</div>
					</div>
				</div>
			</div>

			<button
				type="submit"
				class="hover:opacity-90 px-6 py-4 rounded-xl w-full font-semibold text-[#111827] text-lg transition-opacity"
				style="background: linear-gradient(135deg, {brandColors.primary}, {brandColors.secondary})"
			>
				Save Settings
			</button>
		</form>
	</main>
</div>

<style>
	:global(body) {
		font-family: 'Poppins', sans-serif;
	}
</style>
