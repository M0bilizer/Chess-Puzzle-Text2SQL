<script lang="ts">
type Props = {
	class?: string;
};

let { class: className = '' }: Props = $props();
</script>

<p class={`text-center text-muted-foreground typo-footnote ${className}`}>
	The search engine for chess puzzles
</p>
