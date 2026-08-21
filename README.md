
# bellputrii-project frontend performance optimalization

A simple personal exercise built with **Nuxt 3 + Vue 3 + TypeScript**.

I made this project to practice:

- Performance Optimisation
- Lazy loading for image
- Lazy loading for video
- Lazy loading for component
- Testing the result with Lighthouse and Chrome DevTools

The project intentionally keeps the `/before` and `/after` pages visually similar.
The main difference is **how the browser loads the resources**.

## Pages

### `/before`

A clean baseline version:

- Hero image is loaded eagerly.
- Gallery images use reasonably compressed JPEG assets, but are still eager.
- Video has a direct `src` and uses `preload="metadata"`.
- Interactive component is loaded normally.

The page should still be usable, accessible, technically valid, and reasonably fast. The baseline is intentionally clean so the comparison focuses on loading strategy rather than bad code.

### `/after`

The optimized version:

- Critical hero image is still loaded eagerly.
- Gallery uses responsive WebP files + `srcset` + `sizes`.
- Gallery uses `loading="lazy"`.
- Video poster always renders.
- The MP4 `src` is assigned only when the video area approaches the viewport.
- `IntersectionObserver` is used as the main video lazy-loading technique.
- A small scroll/resize position check acts as a reliable fallback.
- The Vue component uses Nuxt's `Lazy` prefix and `hydrate-on-visible`.

## Why the hero is not lazy-loaded

Lazy loading is not useful for every resource.

The hero image is visible immediately and can become the LCP (Largest Contentful Paint)
element. It should be prioritized instead of delayed.

The resources below the first viewport are the better lazy-loading candidates.

## Run the project

```bash
npm install
npm run dev
```

Development URL:

```text
http://localhost:3000
```

## Test TypeScript

```bash
npm run typecheck
```

## Lighthouse testing

For the final Lighthouse test, **do not use `npm run dev`**.

Use:

```bash
npm run build
npm run preview
```

Then test:

```text
http://localhost:3000/before
http://localhost:3000/after
```

Recommended steps:

1. Open Chrome Incognito.
2. Open DevTools.
3. Use Lighthouse.
4. Test the same device mode for both pages.
5. Run the test 2–3 times.
6. Compare the results.

This project is written to avoid common Lighthouse problems such as:

- remote fonts,
- missing image dimensions,
- missing alt text,
- weak text contrast,
- unnecessary initial video requests on the optimized page,
- large uncompressed image assets,
- layout shift,
- missing meta description,
- missing HTML language,
- unclear keyboard focus states.

> Lighthouse scores depend on the browser, CPU, test mode, extensions, and local
> machine conditions. The code is optimized for a realistic 90+ target, but an
> exact score should be recorded from the actual production-mode test.

## Check video lazy loading

Open:

```text
/after
```

Then:

1. DevTools → Network.
2. Select/filter `Media`.
3. Reload at the top of the page.
4. The video poster should be visible when you scroll down.
5. `performance-demo.mp4` should only be requested when the video section is
   near the viewport.

The `/before` page uses the same MP4 file, but its source is already attached
directly to the video element.

## What to compare in Lighthouse

| Metric | Before | After |
|---|---:|---:|
| Performance | ... | ... |
| Accessibility | ... | ... |
| Best Practices | ... | ... |
| SEO | ... | ... |
| FCP | ... | ... |
| LCP | ... | ... |
| TBT | ... | ... |
| CLS | ... | ... |

## Suggested commits

I recommend committing the learning process gradually rather than uploading all
changes in one commit.

```bash
git init
git add .
git commit -m "feat: create Nuxt performance practice project"

git add .
git commit -m "perf: add responsive lazy loaded images"

git add .
git commit -m "perf: add lazy loading for video"

git add .
git commit -m "perf: lazy load Vue component"

git add .
git commit -m "docs: add Lighthouse testing notes"
```

## Suggested GitHub repository name

```text
bellputrii-project-frontend-performance-optimalization
```

## Suggested repository description

> Personal Nuxt 3 exercise for frontend performance optimization and lazy loading images, video, and Vue components.
