# bellputrii-project frontend performance optimalization

A personal exercise built with **Next.js + TypeScript + App Router**.

## Learning topics

- Performance Optimisation
- Lazy loading for images
- Lazy/deferred loading for video
- Lazy loading for React components
- Lighthouse testing

The `/before` and `/after` pages intentionally keep almost the same visual
appearance. The difference is mainly in **how resources are loaded**.

## Before

- Compressed JPEG images are loaded eagerly.
- Video has a direct MP4 source and uses `preload="metadata"`.
- Interactive component is imported normally.

## After

### Image

- Critical hero image remains eager and high priority.
- Gallery uses pre-generated WebP assets.
- `srcset` and `sizes` allow the browser to choose an appropriate resolution.
- `loading="lazy"` defers gallery images below the fold.
- Width and height are always present to prevent CLS.

### Video

The optimized page intentionally uses a simpler and more reliable technique:

```tsx
<video
  src="/videos/performance-demo.mp4"
  preload="none"
  poster="/images/video-poster-1280.webp"
/>
```

The video always renders and always works. `preload="none"` tells the browser
not to preload the MP4 during the initial page load, so the resource is deferred
until it is needed by the user.

This avoids extra client JavaScript just to manage the video source.

### Component

The component section uses an `IntersectionObserver`. Only when the section is
near the viewport does it mount the component imported using `next/dynamic`.

## Why this version is simpler

Performance optimisation is not about adding as many optimisation techniques
as possible. Extra JavaScript can itself become a performance cost.

For this version:

- Image lazy loading is handled natively by the browser.
- Video deferral is handled natively with `preload="none"`.
- JavaScript is only used where it is actually needed: lazy component loading.
- All images and videos are local.
- No external fonts, analytics, or third-party scripts are used.

## Lighthouse test

For the final test, use a **production build**:

```bash
npm install
npm run build
npm run start
```

Then test:

```text
http://localhost:3000/before
http://localhost:3000/after
```

Recommended:

1. Use Chrome Incognito.
2. Close unnecessary tabs and heavy applications.
3. Test the same Lighthouse mode for both pages.
4. Run each page 2–3 times.
5. Use the representative result.

Do not use `npm run dev` for the final Lighthouse score.

## Lighthouse-friendly implementation

This version includes:

- local system fonts
- no third-party scripts
- compressed local images
- responsive WebP images
- explicit media dimensions
- stable aspect ratios
- lazy gallery images
- deferred video preloading
- viewport-based dynamic component loading
- reserved component height to avoid CLS
- semantic HTML
- descriptive image alt text
- video caption track
- HTML language
- skip link
- visible keyboard focus
- improved text contrast
- larger navigation touch targets
- page-specific titles and meta descriptions
- robots metadata
- app icon
- static asset caching
- response compression

The implementation is designed for a **90+ Lighthouse target** in Performance,
Accessibility, Best Practices, and SEO, but the exact score still depends on
Chrome version, CPU load, throttling, and the local test environment.

## Suggested result table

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

```bash
git init
git add .
git commit -m "feat: create frontend performance practice"

git add .
git commit -m "perf: optimize responsive image loading"

git add .
git commit -m "perf: defer video preload"

git add .
git commit -m "perf: lazy load interactive component"

git add .
git commit -m "docs: add Lighthouse comparison"
```
