<script lang="ts">
	import type { ActionData } from './$types';
	import { enhance } from '$app/forms';
	import { goto } from '$app/navigation';
	import Logo from '$lib/components/Logo.svelte';
	import { theme } from '$lib/stores/theme';

	let { form } = $props<{ form: ActionData }>();

	const brandColors = {
		primary: '#ff8f3b',
		secondary: '#ed1a35'
	};

	let showPassword = $state(false);
</script>

<svelte:head>
	<title>Admin Login</title>
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap"
		rel="stylesheet"
	/>
</svelte:head>

<div class="relative min-h-screen overflow-hidden">
	<!-- Background Image with Gradient Overlay -->
	<div class="absolute inset-0">
		<img
			src="/emediong-umoh-prhHGOOeJws-unsplash.jpg"
			alt="Background"
			class="h-full w-full scale-105 object-cover blur-sm"
		/>
		<div
			class="absolute inset-0"
			style="background: linear-gradient(135deg, rgba(255,143,59,0.85) 0%, rgba(237,26,53,0.75) 50%, rgba(76,105,113,0.9) 100%);"
		></div>
	</div>

	<div class="relative z-10 flex min-h-screen flex-col">
		<div class="flex flex-1 items-center justify-center px-4 py-12">
			<div class="w-full max-w-md">
				<div class="rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)] p-10">
					<h1 class="mb-2 text-center text-3xl font-bold text-[var(--fg-primary)]">Admin Login</h1>
					<p class="mb-8 text-center text-lg text-[var(--fg-muted)]">
						Enter your credentials to continue
					</p>

					<form
						method="POST"
						use:enhance={() => {
							return async ({ result }) => {
								if (result.type === 'redirect') {
									goto(result.location);
								}
							};
						}}
					>
						{#if form?.error}
							<div
								class="mb-5 rounded-lg border border-red-500/20 bg-red-500/10 px-5 py-4 text-base text-red-400"
							>
								{form.error}
							</div>
						{/if}

						<div class="mb-5">
							<label for="email" class="mb-2 block text-lg font-bold text-[var(--fg-primary)]"
								>Email</label
							>
							<input
								type="email"
								name="email"
								id="email"
								required
								value={form?.email || ''}
								class="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] px-5 py-4 text-lg text-[var(--fg-primary)] transition-colors outline-none focus:border-[var(--border-focus)]"
							/>
						</div>

						<div class="mb-8">
							<label for="password" class="mb-2 block text-lg font-bold text-[var(--fg-primary)]"
								>Password</label
							>
							<div class="relative">
								<input
									type={showPassword ? 'text' : 'password'}
									name="password"
									id="password"
									required
									class="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] px-5 py-4 pr-12 text-lg text-[var(--fg-primary)] transition-colors outline-none focus:border-[var(--border-focus)]"
								/>
								<button
									type="button"
									onclick={() => (showPassword = !showPassword)}
									class="absolute top-1/2 right-4 -translate-y-1/2 text-[var(--fg-muted)]"
									aria-label={showPassword ? 'Hide password' : 'Show password'}
								>
									{#if showPassword}
										<svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"
											><path
												stroke-linecap="round"
												stroke-linejoin="round"
												stroke-width="2"
												d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
											/></svg
										>
									{:else}
										<svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"
											><path
												stroke-linecap="round"
												stroke-linejoin="round"
												stroke-width="2"
												d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
											/><path
												stroke-linecap="round"
												stroke-linejoin="round"
												stroke-width="2"
												d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
											/></svg
										>
									{/if}
								</button>
							</div>
						</div>

						<button
							type="submit"
							class="flex w-full justify-center rounded-xl px-5 py-4 text-lg font-bold text-white transition-all hover:opacity-90"
							style="background: linear-gradient(135deg, {brandColors.secondary}, {brandColors.primary});"
						>
							Login
						</button>
					</form>
				</div>
			</div>
		</div>

		<footer class="border-t border-[var(--border)] bg-[var(--bg-secondary)] p-6">
			<div class="flex items-center justify-between text-[var(--fg-primary)]">
				<Logo size="sm" />
				<button
					onclick={() => theme.toggle()}
					class="rounded-lg p-2 text-[var(--fg-primary)] transition-colors hover:bg-[var(--bg-primary)]"
					aria-label="Toggle theme"
				>
					{#if $theme === 'dark'}
						<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"
							><path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
							/></svg
						>
					{:else}
						<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"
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
		</footer>
	</div>
</div>

<style>
	:global(:root) {
		--bg-primary: #ffffff;
		--bg-secondary: #f3f4f6;
		--fg-primary: #111827;
		--fg-muted: #4b5563;
		--border: #d1d5db;
		--border-focus: #9ca3af;
	}
	:global(.dark) {
		--bg-primary: #0a0a0f;
		--bg-secondary: #18181f;
		--fg-primary: #f1f5f9;
		--fg-muted: #94a3b8;
		--border: #27272a;
		--border-focus: #3f3f46;
	}
	:global(body) {
		font-family: 'Poppins', sans-serif;
		font-weight: 500;
	}
</style>
