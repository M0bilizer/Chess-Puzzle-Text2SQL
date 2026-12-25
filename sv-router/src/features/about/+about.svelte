<script lang="ts">
  import ContentPage from "@/common/components/content-page.svelte";
  import Link from "@/common/components/link.svelte";
  import { Separator } from "@/components/ui/separator";
  import TablerArrowUpRight from "~icons/tabler/arrow-up-right";
</script>

<ContentPage class="space-y-6">
  <header class="space-y-4">
    <h1 class="typo-large-title text-left">About</h1>
  </header>
  <Separator />
  <p class="typo-body">
    Hey! This website lets you find chess puzzles using natural language,
    powered by Text2SQL. When you search in plain english, the system reads your
    words and figures out what you&rsquo;re looking for (like piece types, move
    patterns, or checkmate conditions). Then it looks for matching puzzles in
    the database and presents them for your collection!
  </p>
  <p class="typo-body">
    I built this as my final year undergraduate project and I&rsquo;m proud to
    say it received an &ldquo;A&rdquo; grade for its innovation and effort.
    Since then, I&rsquo;ve kept working on it in hopes that it&rsquo;ll be
    useful for other users too!
  </p>
  <p class="typo-body">
    Check out the development journey:
    <Link href="https://github.com/M0bilizer/Chess-Puzzle-Text2SQL">
      https://github.com/M0bilizer/Chess-Puzzle-Text2SQL
      <TablerArrowUpRight class="inline align-baseline" />
    </Link>
  </p>

  <p class="typo-body text-right">
    — <Link href="https://github.com/M0bilizer">
      M0bilizer
      <TablerArrowUpRight class="inline align-baseline" />
    </Link>
  </p>
</ContentPage>
