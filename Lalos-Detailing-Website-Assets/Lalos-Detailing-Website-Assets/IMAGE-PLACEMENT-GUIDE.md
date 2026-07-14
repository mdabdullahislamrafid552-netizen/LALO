# Lalo's Detailing — Image Placement Guide

Copy the entire `public/clients/lalos-detailing/` folder into the website project without changing the internal paths.

## Logo files and display sizes

| File | Use | Recommended CSS display size |
|---|---|---|
| `brand/logo-header-desktop.png` | Desktop header | `width: 110–130px; height: auto` |
| `brand/logo-header-mobile.png` | Mobile header | `width: 74–90px; height: auto` |
| `brand/logo-footer.png` | Footer | `width: 140–170px; height: auto` |
| `brand/favicon-64.png` | Browser favicon | 64×64 source |
| `brand/favicon-32.png` | Small favicon | 32×32 source |
| `brand/apple-touch-icon.png` | Apple/mobile shortcut | 180×180 source |
| `brand/logo-transparent-master.png` | Backup/master PNG | Never stretch; preserve aspect ratio |

The supplied logo source is only 150×150 pixels. These files are suitable for a concept/demo, but a high-resolution transparent PNG or SVG should replace them before final launch.

## Section-by-section image map

| Website section | Image path | Placement notes |
|---|---|---|
| Hero | `/clients/lalos-detailing/hero/hero-machine-polishing.webp` | Full-width hero, center/right focal point, dark overlay behind copy |
| Exterior Detailing card | `/clients/lalos-detailing/services/exterior-detailing.webp` | 4:5 service card, `object-fit: cover` |
| Interior Detailing card | `/clients/lalos-detailing/services/interior-detailing.webp` | 4:5 service card |
| Engine Bay card | `/clients/lalos-detailing/services/engine-bay-detailing.webp` | 4:5 service card |
| Headlight Restoration card | `/clients/lalos-detailing/services/headlight-restoration.webp` | 4:5 service card |
| Paint Polishing card | `/clients/lalos-detailing/services/paint-polishing.webp` | 4:5 service card |
| Wheel Detailing card | `/clients/lalos-detailing/services/wheel-detailing.webp` | 4:5 service card |
| Before/After | `/clients/lalos-detailing/before-after/exterior-before-after.webp` | Keep full 16:9 frame; overlay HTML “Before” and “After” labels |
| Mobile Service | `/clients/lalos-detailing/mobile-service/mobile-detailing-setup.webp` | Wide banner; copy can sit over the darker left side |
| Gallery / Final CTA | `/clients/lalos-detailing/gallery/detailed-sports-car.webp` | Wide image; apply dark gradient for CTA copy |
| Gallery | Other files inside `gallery/` | Use in masonry or responsive grid |

## Source/reference files

Files inside `source/` are evidence and layout references. Do not show the tiny price-list screenshots as the main pricing UI. Extract their information into responsive HTML pricing cards.

- `instagram-profile-reference.png`: business/profile reference
- `instagram-post-reference.png`: real business post reference
- `price-list-basic-deluxe-source.png`: verified Basic, Basic Deluxe and Deluxe prices
- `price-list-full-deluxe-source.png`: verified Full Deluxe and add-on prices
- `layout-reference.png`: layout/composition inspiration only

## Brand rules

- Main background: `#050505`
- Soft black: `#090A0C`
- Panel: `#17191E`
- Primary red: `#E10613`
- Dark red: `#8E0010`
- White: `#F5F5F2`
- Silver: `#C7CBD1`
- Muted text: `#9B9DA3`
- Border: `#2A2D32`

Do not use the gold/orange colors from the layout reference. Keep the website black, red, white and silver.

## Important usage notes

- Generated visuals are concept/demo assets. Do not describe them as verified completed Lalo's Detailing customer projects.
- Use supplied Instagram photos first when a clear, high-quality real project photo is available.
- Preserve image aspect ratios and never stretch the logo.
- Use WebP files directly for faster website loading.
- Keep the original screenshots in `source/`; do not delete them.
- Add meaningful alt text to every content image.
