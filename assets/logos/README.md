# Logo library

Studio, network and client logos for the bottom of project pages.

- **Browse and build a row:** open `assets/logos/index.html` on the site. Click logos to add them to a row, choose the page location, and copy the HTML.
- **Files:** one transparent `.webp` per logo, named by its key (for example `adult-swim.webp`).
- **List:** `logos.json` holds each logo's name, file, size and `scale`. The scale balances wide wordmarks against square marks, so any mix of logos has the same visual weight.

## Markup

```html
<div class="co logos">
  <img class="lg" src="../../assets/logos/adult-swim.webp" width="340" height="64" style="--r:0.67" alt="Adult Swim" loading="lazy" decoding="async">
</div>
```

The row is styled in `assets/css/style.css` (`.co.logos`): right-aligned, with a shared base height (`--lh`).

## Adding a logo

1. Save a transparent, tightly cropped `.webp` here as `<key>.webp`.
2. Add an entry to `logos.json`. Use `scale = sqrt(2.4 / (width / height))`, kept between 0.5 and 1.3.
3. Upload both. The asset page reads `logos.json` directly (its built-in copy is only a fallback). Easiest: use Replace / Add on the asset page, then "Download changes" and drag the files onto GitHub.
