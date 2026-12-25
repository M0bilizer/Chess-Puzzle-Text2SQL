<script lang="ts">
  import { cn } from "@/lib/utils.js";
  import type {
    HTMLAnchorAttributes,
    HTMLButtonAttributes,
  } from "svelte/elements";

  type Props = (Omit<HTMLAnchorAttributes, "href"> & HTMLButtonAttributes) & {
    href: string | undefined;
    class?: string;
  };

  let { href, class: className, children, ...rest }: Props = $props();

  let tag = $derived(href ? "a" : "button");
  let isExternal = $derived(/^https?:\/\//.test(href ?? ""));

  let elementProps = $derived({
    href,
    disabled: !href ? true : undefined,
    class: cn(
      href
        ? isExternal
          ? "text-secondary-foreground underline-offset-4 hover:underline"
          : "underline-offset-4 hover:underline"
        : undefined,
      className,
    ),
    ...rest,
  });
</script>

<svelte:element this={tag as string} {...elementProps}>
  {@render children?.()}
</svelte:element>
