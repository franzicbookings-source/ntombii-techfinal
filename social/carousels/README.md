# Carousels

Instagram and Facebook carousels, 4:5 (1080 × 1350 per slide). They follow on from the launch film in `../facebook-launch/` ("We've been quiet. Because we've been building.").

Each carousel is one HTML panorama, so a thin line can run across the slide edges and join them up as people swipe. `render.cjs` photographs it one slide at a time at 2× and scales each slide down for upload:

```sh
NODE_PATH=$(npm root -g) node social/carousels/render.cjs social/carousels/01-what-we-built
```

The slides land in `<carousel>/exports/` (not committed). Upload them in order as one carousel post.

## Series

| # | Carousel | Status |
| --- | --- | --- |
| 1 | We went quiet. Here's what we built: one live project per slide. | `01-what-we-built/` |
| 2 | What a website costs: the three packages and what each includes. | Planned |
| 3 | Signs your website is costing you customers. | Planned |
| 4 | From a WhatsApp message to a live website: how working with us goes. | Planned |
| 5 | Meet Sabelo, the person behind Ntombii Tech. | Planned |

## 01: What we built

Cover, one slide each for the seven portfolio projects (in `components/portfolio-projects.ts` order, using the captures in `scripts/motion/films/assets/captures/`), then the WhatsApp slide with the 2026 Web Design Award. Project descriptions follow the portfolio copy; prices follow `components/website-packages.ts`.

### Animated version

`01-what-we-built/motion/` turns each slide into a 6-second loop with the launch film's music (HyperFrames). The cover is complete from its first frame, because that frame is the post's thumbnail; its phones scroll their sites and a light runs across the headline. Each project slide brings in its name and devices, scrolls both screens down the real site, then flicks back to the top. The last slide builds to a pulsing WhatsApp button. A light travels along the line on every slide toward the next one.

```sh
node social/carousels/01-what-we-built/motion/render.cjs        # all nine; or name slides: ... render.cjs 0 4 8
```

Upload files land in `01-what-we-built/exports/video/` (1080 × 1350, H.264, AAC 320k, music at about −14.5 LUFS: the build-up on the cover, the drop on the projects, the outro on the last slide). Post the nine videos together as one carousel, in order. Photo and video slides can be mixed if you prefer some still.

Suggested caption:

> We went quiet for a while. This is what we were working on.
>
> Seven websites for South African businesses: a restaurant launch, two online stores, a community organisation, a consulting firm and two security companies. Swipe through to see each one.
>
> Your business could be next. Websites from R2,500.
> WhatsApp us on 081 236 0230 or visit ntombii.tech
