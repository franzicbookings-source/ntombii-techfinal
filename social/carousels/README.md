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

Suggested caption:

> We went quiet for a while. This is what we were working on.
>
> Seven websites for South African businesses: a restaurant launch, two online stores, a community organisation, a consulting firm and two security companies. Swipe through to see each one.
>
> Your business could be next. Websites from R2,500.
> WhatsApp us on 081 236 0230 or visit ntombii.tech
