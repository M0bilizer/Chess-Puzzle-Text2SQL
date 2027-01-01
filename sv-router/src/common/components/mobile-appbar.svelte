<script lang="ts">
  import Chessica from "@/assets/chessica.svelte";
  import LightSwitch from "@/common/components/light-switch.svelte";
  import * as Dialog from "@/components/ui/dialog";
  import { Separator } from "@/components/ui/separator";
  import { p } from "@/router";
  import { isActiveLink } from "sv-router";
  import TablerMenu2 from "~icons/tabler/menu-2";
  import TablerX from "~icons/tabler/x";
</script>

<header class="mb-2 block h-[57px] content-center bg-card p-2 md:hidden">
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
      <LightSwitch />
      <Separator orientation="vertical" class="h-8" />
      <Dialog.Root>
        <Dialog.Trigger
          class="inline-flex size-10 items-center justify-center rounded-md transition-colors hover:bg-card-hover"
          aria-label="Open menu"
        >
          <TablerMenu2 />
        </Dialog.Trigger>
        <Dialog.Content
          class="fixed top-0 right-0 h-screen w-sm max-w-full rounded-none border-l bg-background p-4 shadow-xl data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right data-[state=open]:animate-in data-[state=open]:slide-in-from-right"
        >
          <header class="flex items-center justify-between">
            <Dialog.Title class="typo-title-2">Search Puzzle</Dialog.Title>
            <Dialog.Close
              class="inline-flex size-10 items-center justify-center rounded-md transition-colors hover:bg-card-hover"
              aria-label="Close menu"
            >
              <TablerX />
            </Dialog.Close>
          </header>
          <Separator />
          <ul class="space-y-2 p-2">
            <li>
              <a
                href={p("/")}
                data-preload
                class="flex justify-start rounded-md px-2 py-2 hover:bg-card-hover"
                {@attach isActiveLink({ className: "bg-card-hover" })}
              >
                Home
              </a>
            </li>
            <li>
              <a
                href={p("/about")}
                data-preload
                class="flex justify-start rounded-md px-2 py-2 hover:bg-card-hover"
                {@attach isActiveLink({ className: "bg-card-hover" })}
              >
                About
              </a>
            </li>
            <li>
              <a
                href={p("/settings")}
                data-preload
                class="flex justify-start rounded-md px-2 py-2 hover:bg-card-hover"
                {@attach isActiveLink({ className: "bg-card-hover" })}
              >
                Settings
              </a>
            </li>
          </ul>
        </Dialog.Content>
      </Dialog.Root>
    </div>
  </nav>
</header>
