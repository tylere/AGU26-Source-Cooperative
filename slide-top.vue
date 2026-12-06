<!-- In `pnpm dev` (all slides), label the slides that appear in only one version of the deck. -->
<template>
  <div v-if="$frontmatter.onlyBadge" class="only-badge" :class="$frontmatter.only">
    {{ $frontmatter.only }} only
  </div>
</template>

<style scoped>
.only-badge {
  position: absolute; top: .6rem; right: .6rem; z-index: 100;
  padding: .15rem .55rem; border-radius: 3px;
  font-family: var(--src-mono); font-size: .65rem; text-transform: uppercase; letter-spacing: .06em;
  color: #121A1B;
}
.only-badge.live { background: #4ade80; }
.only-badge.export { background: #facc15; }
</style>
