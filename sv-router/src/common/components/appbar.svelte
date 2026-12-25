<script lang="ts">
  import Chessica from "@/assets/chessica.svelte";
  import LightSwitch from "@/common/components/light-switch.svelte";
  import Link from "@/common/components/link.svelte";
  import { buttonVariants } from "@/components/ui/button";
  import { Separator } from "@/components/ui/separator";
  import { p } from "@/router";
</script>

<header
  class="mb-2 hidden h-[77px] content-center bg-card px-4 md:block md:px-8"
>
  <nav class="grid grid-cols-[auto_1fr_auto] *:flex *:items-center">
    <div>
      <a
        href={p("/")}
        class="flex flex-row items-center text-card-foreground"
        data-preload
      >
        <Chessica size={36} color="currentColor" />
        <span class="typo-title-3 inline">AskChessica</span>
      </a>
    </div>
    <div></div>
    <div class="gap-2">
      <Link href={p("/about")} class={buttonVariants({ variant: "subtle" })}>
        About
      </Link>
      <Link href={p("/settings")} class={buttonVariants({ variant: "subtle" })}>
        Settings
      </Link>
      <Separator orientation="vertical" class="h-8" />
      <LightSwitch />
    </div>
  </nav>
</header>
