<script lang="ts">
  import { Progress } from "@/components/ui/progress";
  import { p } from "@/router";
  import SvelteVirtualList from "@humanspeak/svelte-virtual-list";
  import { Chessground } from "svelte5-chessground";
  import TablerCheck from "~icons/tabler/check";
  import TablerPlay from "~icons/tabler/play";

  import { currentCollection } from "../core/current-collection.svelte";

  type Props = {
    currentId: string;
    class?: string;
  };
  let { currentId, class: className }: Props = $props();

  let listRef: SvelteVirtualList | undefined = $state();
  export async function scrollToCurrent() {
    // put an wait so onMount can work properly
    await new Promise((resolve) => setTimeout(resolve, 1));
    const index = currentCollection.puzzles.findIndex(
      (p) => p.puzzleId === currentId,
    );
    if (index === -1) return;
    listRef?.scroll({ index: index, smoothScroll: true, align: "top" });
  }

  let solved = $derived(
    currentCollection.puzzles.filter((p) => p.result).length,
  );
</script>

{#if currentCollection.isActive}
  <section
    class={[
      "flex h-full w-full max-w-md flex-col space-y-2 divide-y divide-border rounded-xl bg-card py-2 shadow-sm",
      className,
    ]}
  >
    <header class="flex shrink-0 flex-col px-2 pb-1">
      <span class="typo-footnote text-muted-foreground">
        Current collection:
      </span>
      <h2 class="typo-title-3 text-card-foreground">
        {currentCollection.name}
      </h2>
    </header>
    <SvelteVirtualList
      items={currentCollection.puzzles}
      bind:this={listRef as SvelteVirtualList}
      containerClass="relative overflow-hidden w-[244px] h-full"
    >
      {#snippet renderItem(puzzle, index)}
        {@const result = puzzle.result}
        {@const isCurrent = puzzle.puzzleId == currentId}
        <a
          href={p("/puzzle/:id", { params: { id: puzzle.puzzleId } })}
          data-scroll-to-top="false"
          class={[
            "flex cursor-pointer flex-row items-center rounded-none px-0 py-1 group hover:bg-primary-hover",
            {
              "bg-success-foreground text-success":
                result === true && !isCurrent,
            },
            { "bg-primary-foreground": isCurrent },
          ]}
        >
          <div
            class="grid min-w-10 grow grid-rows-3 items-start justify-items-center"
          >
            <span
              class="typo-body"
              class:line-through={result === true}
              class:text-success={result === true && !isCurrent}
              class:group-hover:text-primary-foreground={true}
            >
              &nbsp;{index + 1}.&nbsp;
            </span>
            <div class="self-center">
              {#if isCurrent}
                <TablerPlay />
              {:else if result === true}
                <TablerCheck class="group-hover:text-primary-foreground" />
              {/if}
            </div>
            <div></div>
          </div>
          <div
            class="thumbnail mr-1 overflow-hidden rounded-sm"
            class:brightness-75={result === true && !isCurrent}
            class:group-hover:brightness-100={true}
          >
            <Chessground
              fen={puzzle.fen}
              orientation={puzzle.orientation}
              viewOnly={true}
            />
          </div>
        </a>
      {/snippet}
    </SvelteVirtualList>
    <footer class="px-2 py-1">
      <div class="grid grid-cols-[auto_1fr] items-center gap-4">
        <span class="typo-caption-2">
          {solved}/{currentCollection.totalPuzzles} Completed
        </span>
        <Progress value={solved} max={currentCollection.totalPuzzles} />
      </div>
    </footer>
  </section>
{/if}

<style>
  /* hide the coordinates */
  .thumbnail :global(.ranks),
  .thumbnail :global(.files) {
    visibility: hidden;
  }
</style>
