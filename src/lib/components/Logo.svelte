<script lang="ts">
	let { size = 'md', showText = true } = $props<{
		size?: 'sm' | 'md' | 'lg';
		showText?: boolean;
	}>();

	const sizes: Record<string, string> = {
		sm: 'h-6',
		md: 'h-8',
		lg: 'h-12'
	};

	const textSizes: Record<string, string> = {
		sm: 'text-sm',
		md: 'text-base',
		lg: 'text-xl'
	};
</script>

<div class="flex items-center gap-2">
	<img
		src="/logo.png"
		alt="Inventors Community"
		class={sizes[size]}
		style="object-fit: contain; opacity: 0.85;"
	/>
	{#if showText}
		<span class={textSizes[size]}>by Inventors Community</span>
	{/if}
</div>
