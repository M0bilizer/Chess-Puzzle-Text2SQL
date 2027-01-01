<script lang="ts">
  import { cn } from "@/lib/utils.js";
  import type { Move } from "chess.js";
  import TablerCheck from "~icons/tabler/check";
  import TablerChess from "~icons/tabler/chess";
  import TablerChessBishop from "~icons/tabler/chess-bishop";
  import TablerChessBishopFilled from "~icons/tabler/chess-bishop-filled";
  import TablerChessFilled from "~icons/tabler/chess-filled";
  import TablerChessKing from "~icons/tabler/chess-king";
  import TablerChessKingFilled from "~icons/tabler/chess-king-filled";
  import TablerChessKnight from "~icons/tabler/chess-knight";
  import TablerChessKnightFilled from "~icons/tabler/chess-knight-filled";
  import TablerChessQueen from "~icons/tabler/chess-queen";
  import TablerChessQueenFilled from "~icons/tabler/chess-queen-filled";
  import TablerChessRook from "~icons/tabler/chess-rook";
  import TablerChessRookFilled from "~icons/tabler/chess-rook-filled";
  import TablerX from "~icons/tabler/x";

  type Props = {
    move: Move | null | undefined;
    isActive?: boolean;
    isLatest?: boolean;
    feedback?: "correct" | "wrong";
    onClick?: () => void;
    disabled?: boolean;
  };
  const { move, isActive, isLatest, onClick, feedback, disabled }: Props =
    $props();

  const pieceIcons = {
    p: { outline: TablerChess, filled: TablerChessFilled },
    b: { outline: TablerChessBishop, filled: TablerChessBishopFilled },
    n: { outline: TablerChessKnight, filled: TablerChessKnightFilled },
    r: { outline: TablerChessRook, filled: TablerChessRookFilled },
    q: { outline: TablerChessQueen, filled: TablerChessQueenFilled },
    k: { outline: TablerChessKing, filled: TablerChessKingFilled },
  };
</script>

<button
  class={cn(
    "relative",
    disabled ? "cursor-default" : "cursor-pointer",
    !disabled && move !== undefined && "hover:bg-card-hover",
    isActive &&
      // active button shouldn't be clickable so there's no hover
      "bg-secondary text-tertiary-foreground hover:bg-secondary cursor-default",
    isLatest && "border-2 border-tertiary",
  )}
  onclick={disabled ? undefined : onClick}
>
  <div class="flex items-center gap-1">
    {#if move}
      {@const Icon = pieceIcons[move.piece as keyof typeof pieceIcons]}
      {@const isWhite = move.color === "w"}

      <span>
        {#if isWhite}
          <!-- White: outline in light mode, filled in dark mode -->
          <span class="block dark:hidden"><Icon.outline /></span>
          <span class="hidden dark:block"><Icon.filled /></span>
        {:else}
          <!-- Black: filled in light mode, outline in dark mode -->
          <span class="hidden dark:block"><Icon.outline /></span>
          <span class="block dark:hidden"><Icon.filled /></span>
        {/if}
      </span>
      <span>
        {move.san}
      </span>
      {#if feedback === "correct"}
        <TablerCheck />
      {:else if feedback === "wrong"}
        <TablerX />
      {/if}
    {:else if move === null}
      <span class="text-muted-foreground">—</span>
    {:else}
      <!-- undefined -->
      <span></span>
    {/if}
  </div>
</button>
