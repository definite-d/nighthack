<script lang="ts">
	import type { PageData, ActionData } from './$types';
	import { enhance } from '$app/forms';
	import { theme } from '$lib/stores/theme';

	let { data, form } = $props<{ data: PageData; form: ActionData }>();

	let selectedRegistration = $state<(typeof data.registrations)[0] | null>(null);
	let showModal = $state(false);

	const brandColors = {
		primary: '#ff8f3b',
		secondary: '#ed1a35'
	};

	function viewDetails(reg: (typeof data.registrations)[0]) {
		selectedRegistration = reg;
		showModal = true;
	}
</script>

<svelte:head>
	<title>Admin Dashboard - {data.settings.eventName || 'Hackathon'}</title>
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap"
		rel="stylesheet"
	/>
</svelte:head>

<div class="bg-[var(--bg-primary)] min-h-screen text-[var(--fg-primary)]">
	<header class="border-[var(--border)] border-b">
		<div class="flex justify-between items-center mx-auto px-4 py-4 max-w-7xl">
			<h1 class="font-bold text-xl sm:text-2xl">Admin Dashboard</h1>
			<div class="flex items-center gap-4 text-xs sm:text-sm">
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
				<a href="/admin/settings" class="text-[var(--fg-muted)] hover:text-[var(--fg-primary)]"
					>Settings</a
				>
				<a href="/" class="text-[var(--fg-muted)] hover:text-[var(--fg-primary)]">← Home</a>
				<form method="POST" action="?/logout">
					<button type="submit" class="text-[var(--fg-muted)] hover:text-[var(--fg-primary)]"
						>Logout</button
					>
				</form>
			</div>
		</div>
	</header>

	<main class="mx-auto px-3 sm:px-4 py-4 sm:py-6 max-w-7xl">
		<div class="gap-3 grid grid-cols-2 sm:grid-cols-3 mb-6 sm:mb-8">
			<div class="bg-[var(--bg-secondary)] p-3 sm:p-4 border border-[var(--border)] rounded-xl">
				<p class="text-[var(--fg-muted)] text-xs sm:text-sm">Total Registrations</p>
				<p class="font-bold text-xl sm:text-2xl">{data.stats.total}</p>
			</div>
			<div class="bg-[var(--bg-secondary)] p-3 sm:p-4 border border-[var(--border)] rounded-xl">
				<p class="text-[var(--fg-muted)] text-xs sm:text-sm">Avg Team Size</p>
				<p class="font-bold text-xl sm:text-2xl">{data.stats.avgTeamSize.toFixed(1)}</p>
			</div>
			<div
				class="col-span-2 sm:col-span-1 bg-[var(--bg-secondary)] p-3 sm:p-4 border border-[var(--border)] rounded-xl"
			>
				<p class="text-[var(--fg-muted)] text-xs sm:text-sm">Latest Registration</p>
				<p class="font-medium text-sm sm:text-base truncate">
					{data.registrations[0]?.teamName || 'None yet'}
				</p>
			</div>
		</div>

		<div
			class="bg-[var(--bg-secondary)] mb-6 sm:mb-8 border border-[var(--border)] rounded-xl overflow-hidden"
		>
			<div class="p-3 sm:p-4 border-[var(--border)] border-b">
				<div class="flex sm:flex-row flex-col sm:justify-between sm:items-center gap-3">
					<h2 class="font-semibold text-base sm:text-lg">Registrations</h2>
					<form method="GET" class="flex sm:flex-row flex-col sm:items-center gap-2">
						<input
							type="text"
							name="search"
							placeholder="Search teams..."
							value={data.search}
							class="bg-[var(--bg-primary)] px-3 py-2 border border-[var(--border)] focus:border-[var(--border-focus)] rounded-lg outline-none w-full sm:w-48 text-sm"
						/>
						<button
							type="submit"
							class="px-4 py-2 rounded-lg font-medium text-[#111827] text-sm transition-colors"
							style="background-color: {brandColors.primary}">Search</button
						>
					</form>
				</div>
			</div>

			<div class="overflow-x-auto">
				<table class="w-full min-w-[500px]">
					<thead class="bg-[var(--bg-primary)] border-[var(--border)] border-b">
						<tr>
							<th
								class="px-3 sm:px-4 py-2 sm:py-3 font-medium text-[var(--fg-muted)] text-xs text-left uppercase"
								>Team</th
							>
							<th
								class="px-3 sm:px-4 py-2 sm:py-3 font-medium text-[var(--fg-muted)] text-xs text-left uppercase"
								>Email</th
							>
							<th
								class="px-3 sm:px-4 py-2 sm:py-3 font-medium text-[var(--fg-muted)] text-xs text-left uppercase"
								>Size</th
							>
							<th
								class="px-3 sm:px-4 py-2 sm:py-3 font-medium text-[var(--fg-muted)] text-xs text-left uppercase"
								>Submitted</th
							>
							<th
								class="px-3 sm:px-4 py-2 sm:py-3 font-medium text-[var(--fg-muted)] text-xs text-left uppercase"
								>Actions</th
							>
						</tr>
					</thead>
					<tbody class="divide-y divide-[var(--border)]">
						{#if data.registrations.length === 0}
							<tr>
								<td colspan="5" class="px-4 py-12 text-[var(--fg-muted)] text-center">
									<svg
										class="opacity-50 mx-auto mb-3 w-12 h-12"
										fill="none"
										viewBox="0 0 24 24"
										stroke="currentColor"
									>
										<path
											stroke-linecap="round"
											stroke-linejoin="round"
											stroke-width="1.5"
											d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
										/>
									</svg>
									<p class="text-sm">No registrations found</p>
								</td>
							</tr>
						{:else}
							{#each data.registrations as reg}
								<tr
									class="hover:bg-[var(--bg-primary)] cursor-pointer"
									onclick={() => viewDetails(reg)}
								>
									<td class="px-3 sm:px-4 py-3 font-medium text-sm">{reg.teamName}</td>
									<td class="px-3 sm:px-4 py-3 text-[var(--fg-muted)] text-sm">{reg.leadEmail}</td>
									<td class="px-3 sm:px-4 py-3 text-[var(--fg-muted)] text-sm">{reg.teamSize}</td>
									<td class="px-3 sm:px-4 py-3 text-[var(--fg-muted)] text-sm"
										>{new Date(reg.submittedAt).toLocaleDateString()}</td
									>
									<td class="px-3 sm:px-4 py-3 text-sm" onclick={(e) => e.stopPropagation()}>
										<button
											onclick={() => viewDetails(reg)}
											class="text-xs"
											style="color: {brandColors.primary}">View</button
										>
									</td>
								</tr>
							{/each}
						{/if}
					</tbody>
				</table>
			</div>

			{#if data.totalPages > 1}
				<div
					class="flex sm:flex-row flex-col justify-between items-center gap-3 p-3 sm:p-4 border-[var(--border)] border-t"
				>
					<div class="flex flex-wrap justify-center gap-1">
						{#each Array(data.totalPages) as _, i}
							<a
								href="?page={i + 1}&search={data.search}"
								class="rounded px-2 py-1 text-xs sm:px-3 sm:text-sm {data.page === i + 1
									? 'bg-[var(--fg-primary)] text-[var(--bg-primary)]'
									: 'bg-[var(--bg-primary)] text-[var(--fg-muted)]'}">{i + 1}</a
							>
						{/each}
					</div>
				</div>
			{/if}
		</div>

		{#if data.dailyCounts.length > 0}
			<div class="bg-[var(--bg-secondary)] p-4 border border-[var(--border)] rounded-xl">
				<h2 class="mb-4 font-semibold text-lg">Registrations Over Time</h2>
				<div class="overflow-x-auto">
					<table class="w-full min-w-[200px]">
						<thead>
							<tr>
								<th class="pb-2 font-medium text-[var(--fg-muted)] text-xs text-left uppercase"
									>Date</th
								>
								<th class="pb-2 font-medium text-[var(--fg-muted)] text-xs text-left uppercase"
									>Count</th
								>
							</tr>
						</thead>
						<tbody>
							{#each data.dailyCounts as day}
								<tr>
									<td class="py-1 text-sm">{day.date}</td>
									<td class="py-1 font-medium text-sm" style="color: {brandColors.primary}"
										>{day.count}</td
									>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>
			</div>
		{/if}
	</main>
</div>

{#if showModal && selectedRegistration}
	<div
		class="z-50 fixed inset-0 flex justify-center items-center bg-black/60 p-4"
		role="dialog"
		aria-modal="true"
		onclick={(e) => { if (e.target === e.currentTarget) showModal = false; }}
		onkeydown={(e) => e.key === 'Escape' && (showModal = false)}
		tabindex="-1"
	>
		<div
			class="bg-[var(--bg-secondary)] border border-[var(--border)] rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
			role="document"
		>
			<div class="p-4 sm:p-6">
				<div class="flex justify-between items-start mb-4">
					<h2 class="font-bold text-lg sm:text-xl">{selectedRegistration.teamName}</h2>
					<button
						onclick={() => (showModal = false)}
						class="text-[var(--fg-muted)] hover:text-[var(--fg-primary)] text-2xl">&times;</button
					>
				</div>
				<div class="space-y-4">
					<div>
						<p class="text-[var(--fg-muted)] text-xs sm:text-sm">Reference ID</p>
						<p class="font-mono text-sm">{selectedRegistration.referenceId}</p>
					</div>
					<div>
						<p class="text-[var(--fg-muted)] text-xs sm:text-sm">Project Idea</p>
						<p class="text-sm">{selectedRegistration.projectIdea || 'N/A'}</p>
					</div>
					<div>
						<p class="mb-2 text-[var(--fg-muted)] text-xs sm:text-sm">
							Team Members ({selectedRegistration.members.length})
						</p>
						<div class="gap-2 grid sm:grid-cols-2">
							{#each selectedRegistration.members as member}
								<div class="bg-[var(--bg-primary)] p-3 border border-[var(--border)] rounded-lg">
									<p class="font-medium">{member.fullName}</p>
									<p class="text-[var(--fg-muted)] text-xs">{member.email}</p>
									<p class="text-[var(--fg-muted)] text-xs">Role: {member.role}</p>
									<p class="text-[var(--fg-muted)] text-xs">Skills: {member.skills}</p>
									{#if member.githubHandle}
										<p class="text-[var(--fg-muted)] text-xs">GitHub: {member.githubHandle}</p>
									{/if}
								</div>
							{/each}
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
{/if}

<style>
	:global(body) {
		font-family: 'Poppins', sans-serif;
	}
</style>