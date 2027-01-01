<script lang="ts">
  import Link from "@/common/components/link.svelte";
  import TooltipButton from "@/common/components/tooltip-button.svelte";
  import { ordinalSuffix } from "@/common/utils";
  import * as Accordion from "@/components/ui/accordion";
  import { Progress } from "@/components/ui/progress";
  import { cn } from "@/lib/utils.js";
  import { p } from "@/router";
  import SvelteVirtualList from "@humanspeak/svelte-virtual-list";
  import { Chessground } from "svelte5-chessground";
  import ArrowBarDown from "~icons/tabler/arrow-bar-down";
  import ArrowBarToUp from "~icons/tabler/arrow-bar-to-up";
  import TablerCheck from "~icons/tabler/check";
  import ChevronLeft from "~icons/tabler/chevron-left";
  import ChevronRight from "~icons/tabler/chevron-right";
  import TablerPlay from "~icons/tabler/play";

  import { currentCollection } from "../core/current-collection-store.svelte";

  type PlaylistPuzzle = (typeof currentCollection.puzzles)[number];

  type Props = {
    currentId: string;
    open: boolean;
    class?: string;
  };
  let { currentId, open = $bindable(), class: className }: Props = $props();

  let value = $state(open ? "1" : "");

  let desktopListRef: SvelteVirtualList | undefined = $state();
  let mobileListRef: SvelteVirtualList | undefined = $state();
  export async function scrollToCurrent() {
    // put an wait so onMount can work properly
    await new Promise((resolve) => setTimeout(resolve, 1));
    const index = currentCollection.puzzles.findIndex(
      (p) => p.puzzleId === currentId,
    );
    if (index === -1) return;
    desktopListRef?.scroll({ index, smoothScroll: true, align: "top" });
    mobileListRef?.scroll({ index, smoothScroll: true, align: "center" });
  }

  let solved = $derived(
    currentCollection.puzzles.filter((p) => p.result).length,
  );
  let index = $derived(
    currentCollection.puzzles.findIndex((p) => p.puzzleId === currentId),
  );
  let prev = $derived(currentCollection.prev(currentId)?.puzzleId);
  let next = $derived(currentCollection.next(currentId)?.puzzleId);
</script>

{#snippet puzzleRow(
  puzzle: PlaylistPuzzle,
  index: number,
  layout: "desktop" | "mobile",
)}
  {@const result = puzzle.result}
  {@const isCurrent = puzzle.puzzleId == currentId}
  <a
    href={p("/puzzle/:id", { params: { id: puzzle.puzzleId } })}
    data-scroll-to-top="false"
    class={cn(
      "group cursor-pointer hover:bg-card-hover",
      layout === "desktop"
        ? "flex flex-row items-center rounded-none px-0 py-1"
        : "m-2 flex flex-col items-center gap-2 rounded-lg py-2 px-1",
      {
        "bg-success text-success-foreground hover:bg-success-hover":
          result === true && !isCurrent,
        "bg-secondary text-secondary-foreground hover:bg-secondary-hover":
          isCurrent,
        "border border-border":
          result === false && !isCurrent && layout === "mobile",
      },
    )}
  >
    {#if layout === "desktop"}
      <div
        class="grid min-w-10 grow grid-rows-3 items-start justify-items-center"
      >
        <span class="typo-body" class:line-through={result === true}>
          &nbsp;{index + 1}.&nbsp;
        </span>
        <div class="self-center">
          {#if isCurrent}
            <TablerPlay />
          {:else if result === true}
            <TablerCheck />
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
    {:else}
      <div class="thumbnail mr-1 overflow-hidden rounded-sm">
        <Chessground
          fen={puzzle.fen}
          orientation={puzzle.orientation}
          viewOnly={true}
        />
      </div>
      <div class="flex flex-row items-center gap-2">
        <span class="typo-body" class:line-through={result === true}>
          &nbsp;{Number(index) + 1}.&nbsp;
        </span>
        {#if isCurrent}
          <TablerPlay />
        {:else if result === true}
          <TablerCheck />
        {/if}
      </div>
    {/if}
  </a>
{/snippet}

{#snippet progressFooter(cls: string)}
  <div
    class={cn(
      "grid grid-cols-[auto_1fr] items-center gap-4 bg-card px-1 py-2",
      cls,
    )}
  >
    <span class="typo-caption-2">
      {solved}/{currentCollection.totalPuzzles} Completed
    </span>
    <Progress value={solved} max={currentCollection.totalPuzzles} />
  </div>
{/snippet}

{#if currentCollection.isActive}
  <!-- Desktop -->
  <aside class="hidden max-h-[700px] shrink-0 space-y-1 lg:flex">
    <section
      class={cn(
        "flex h-full w-full max-w-md flex-col space-y-2 divide-y divide-border rounded-xl bg-card py-2 shadow-sm",
        className,
      )}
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
        bind:this={desktopListRef as SvelteVirtualList}
        containerClass="relative overflow-hidden w-[244px] h-full"
      >
        {#snippet renderItem(puzzle, index)}
          {@render puzzleRow(puzzle, index, "desktop")}
        {/snippet}
      </SvelteVirtualList>
      <footer class="px-2 py-1">
        {@render progressFooter("")}
      </footer>
    </section>
  </aside>

  <!-- Mobile -->
  <aside class="w-full md:col-span-2 lg:col-span-1 lg:hidden">
    <section class={className}>
      <Accordion.Root
        type="single"
        bind:value
        onValueChange={(v) => (open = v !== "")}
        class="rounded-t-2xl bg-card"
      >
        <Accordion.Item value="1" class="gap-0">
          <header class="flex items-center justify-between p-2">
            <div>
              <p class="typo-footnote text-muted-foreground">
                Playing the {index + 1}<sup>{ordinalSuffix(index + 1)}</sup> puzzle
                of this collection:
              </p>
              <h2 class="typo-title-3 text-card-foreground inline">
                {currentCollection.name}
              </h2>
            </div>
            <div class="flex flex-row items-center gap-2">
              <TooltipButton
                message={prev ? "Previous puzzle" : "No previous puzzle"}
              >
                {#snippet button()}
                  <Link
                    href={prev
                      ? p("/puzzle/:id", { params: { id: prev } })
                      : undefined}
                    class="inline-flex size-12 items-center justify-center rounded-md transition-colors hover:bg-card-hover"
                  >
                    <ChevronLeft />
                  </Link>
                {/snippet}
              </TooltipButton>
              <TooltipButton message={next ? "Next puzzle" : "No next puzzle"}>
                {#snippet button()}
                  <Link
                    href={next
                      ? p("/puzzle/:id", { params: { id: next } })
                      : undefined}
                    data-scroll-to-top="false"
                    class="inline-flex size-12 items-center justify-center rounded-md transition-colors hover:bg-card-hover"
                  >
                    <ChevronRight />
                  </Link>
                {/snippet}
              </TooltipButton>

              <Accordion.Trigger
                class="group inline-flex size-12 items-center justify-center rounded-md transition-colors hover:bg-card-hover [&_[data-slot=accordion-trigger-icon]]:hidden!"
                aria-label="Toggle puzzle list"
              >
                <ArrowBarToUp
                  class="hidden size-6 group-data-[state=open]:block"
                />
                <ArrowBarDown
                  class="block size-6 group-data-[state=open]:hidden"
                />
              </Accordion.Trigger>
            </div>
          </header>
          <Accordion.Content class="px-1 py-0">
            <SvelteVirtualList
              bind:this={mobileListRef as SvelteVirtualList}
              orientation="horizontal"
              items={currentCollection.puzzles}
              containerClass="relative overflow-hidden w-full h-[275px] bg-background"
            >
              {#snippet renderItem(puzzle, index)}
                {@render puzzleRow(puzzle, index, "mobile")}
              {/snippet}
            </SvelteVirtualList>
          </Accordion.Content>
        </Accordion.Item>
      </Accordion.Root>
      {@render progressFooter("rounded-b-none md:rounded-b-lg")}
    </section>
  </aside>
{/if}

<style>
  /* hide the coordinates */
  .thumbnail :global(.ranks),
  .thumbnail :global(.files) {
    visibility: hidden;
  }
</style>
