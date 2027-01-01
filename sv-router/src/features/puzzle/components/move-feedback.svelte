<script lang="ts">
  import { Button } from "@/components/ui/button";
  import TablerCheck from "~icons/tabler/check";
  import TablerChessKing from "~icons/tabler/chess-king";
  import TablerChessKingFilled from "~icons/tabler/chess-king-filled";
  import TablerPlay from "~icons/tabler/play";
  import TablerTrophy from "~icons/tabler/trophy";
  import TablerX from "~icons/tabler/x";

  type Props = {
    playerColor: "w" | "b";
    isComplete: boolean;
    moveResult?: "correct" | "wrong";
    onHint: () => void;
    onSolution: () => void;
    hasNext: boolean;
    onNext: () => void;
  };
  let {
    playerColor,
    isComplete,
    moveResult = undefined,
    onHint,
    onSolution,
    hasNext,
    onNext,
  }: Props = $props();
</script>

<section
  class="flex h-[140px] w-full flex-col items-center justify-center gap-4 rounded-b-lg bg-card"
>
  {#if isComplete}
    {#if hasNext}
      <Button
        onclick={onNext}
        variant="default"
        class="h-[100px] w-full rounded-none"
      >
        <TablerPlay class="size-12" /><span class="typo-title-2">
          Next Puzzle
        </span>
      </Button>
    {:else}
      <div class="feedback">
        <TablerTrophy class="size-16 text-success" />
        <div class="instruction">
          <strong class="typo-title-2 text-card-foreground">Success</strong>
          <em class="typo-footnote mt-1">Puzzle completed</em>
        </div>
      </div>
    {/if}
  {:else if moveResult === "wrong"}
    <div class="feedback">
      <TablerX class="size-16 text-destructive" />
      <div class="instruction">
        <strong class="typo-title-3 text-card-foreground">
          That's not the move
        </strong>
        <em class="typo-footnote">Try something else.</em>
      </div>
    </div>
  {:else if moveResult === "correct"}
    <div class="feedback">
      <TablerCheck class="size-16 text-primary" />
      <div class="instruction">
        <strong class="typo-title-3 text-card-foreground">Best move!</strong>
        <em class="typo-footnote">Keep going...</em>
      </div>
    </div>
  {:else}
    <div class="feedback">
      <span class="text-foreground dark:text-foreground">
        {#if playerColor === "w"}
          <span class="block dark:hidden">
            <TablerChessKing class="size-16" />
          </span>
          <span class="hidden dark:block">
            <TablerChessKingFilled class="size-16" />
          </span>
        {:else}
          <span class="hidden dark:block">
            <TablerChessKing class="size-16" />
          </span>
          <span class="block dark:hidden">
            <TablerChessKingFilled class="size-16" />
          </span>
        {/if}
      </span>
      <div class="instruction">
        <strong class="typo-title-3 text-card-foreground">
          You&rsquo;re {playerColor === "w" ? "white" : "black"}
        </strong>
        <em class="typo-footnote">It&rsquo;s your turn!</em>
      </div>
    </div>
  {/if}
  {#if !isComplete}
    <div class="flex w-full justify-around">
      <Button variant="subtle" size="sm" onclick={onHint}>Hint</Button>
      <Button variant="subtle" size="sm" onclick={onSolution}>Solution</Button>
    </div>
  {/if}
</section>

<style>
  .feedback {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .instruction {
    display: flex;
    flex-direction: column;
  }
</style>
