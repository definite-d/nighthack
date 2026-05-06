<script lang="ts">
	import './layout.css';
	import { theme } from '$lib/stores/theme';
	import { onMount } from 'svelte';

	let { children } = $props();

	onMount(() => {
		theme.init($theme);
	});
</script>

<svelte:head>
	<link rel="icon" href="/logo.png" type="image/png" />
</svelte:head>
{@render children()}
