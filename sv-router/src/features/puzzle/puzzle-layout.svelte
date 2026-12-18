<script lang="ts">
import Header from '@/common/components/header.svelte';

let { children } = $props();
</script>

<Header />
{@render children()}
