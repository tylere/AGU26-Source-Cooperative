// A slide whose frontmatter has `only: live` or `only: export` appears in just that
// version of the deck. SLIDEV_TARGET picks the version:
//   live (default): `pnpm build` (GitHub Pages) and `pnpm dev:live`
//   export: `pnpm export:static` and `pnpm dev:export`
//   all: `pnpm dev`, for editing both versions side by side; slide-top.vue badges
//        the live-only and export-only slides there.
export default () => [{
  transformSlide(_content: string, frontmatter: Record<string, unknown>) {
    const target = process.env.SLIDEV_TARGET ?? 'live'
    if (!frontmatter.only) return
    if (target === 'all') frontmatter.onlyBadge = true
    else if (frontmatter.only !== target) frontmatter.hide = true
  },
}]
