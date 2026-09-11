import { ArtStage } from "@/components/ui/ArtStage";

/*
 * The hero artwork for each service page.
 *
 * Every ring, glow and spark below is measured in its own render's pixel grid,
 * so the added light lands on what the artwork already draws. They live
 * together because they are the same kind of thing measured the same way —
 * and because the pages themselves are then just copy plus a reference.
 */

const SIZES = "(min-width: 1280px) 42rem, (min-width: 1024px) 34rem, 92vw";
const FRAME = "mx-auto max-w-[34rem] lg:max-w-[38rem] xl:max-w-[42rem]";

/** Robot with a pen, beside a brand board, business card and mug. */
export const BrandArt = (
  <ArtStage
    id="brand-hero"
    src="/images/brand-hero.png"
    alt="The Appoint Digital mascot holding a pen beside a brand identity board, business card and mug"
    w={1402}
    h={1122}
    rings={[
      { cx: 700, cy: 940, rx: 610, ry: 96, dur: 12 },
      { cx: 700, cy: 560, rx: 640, ry: 450, tilt: -12, dur: 17 },
    ]}
    glows={[
      { cx: 545, cy: 305, r: 105, colour: "#8b5cf6", dur: 4.4 },
      { cx: 1195, cy: 465, r: 100, colour: "#a855f7", dur: 5.2 },
      { cx: 1195, cy: 670, r: 115, colour: "#6366f1", dur: 4.8 },
    ]}
    sparks={[
      { x: 120, y: 210, r: 5, dur: 3.4 },
      { x: 1330, y: 250, r: 4, dur: 4.2 },
      { x: 90, y: 690, r: 4.5, dur: 3.8 },
      { x: 1350, y: 900, r: 5, dur: 4.6 },
    ]}
    priority
    floatSeconds={13}
    sizes={SIZES}
    className={FRAME}
  />
);

/** Monitor and phone showing a build in progress, mascot presenting. */
export const WebDesignArt = (
  <ArtStage
    id="web-hero"
    src="/images/web-hero.png"
    alt="The Appoint Digital mascot presenting a website on a monitor and a phone"
    w={1408}
    h={1117}
    rings={[
      { cx: 700, cy: 975, rx: 610, ry: 104, dur: 11 },
      { cx: 700, cy: 975, rx: 430, ry: 74, dur: 8 },
      { cx: 700, cy: 975, rx: 262, ry: 46, dur: 6 },
    ]}
    glows={[
      { cx: 315, cy: 190, r: 132, colour: "#a855f7", dur: 4.4 },
      { cx: 1247, cy: 450, r: 150, colour: "#3b82f6", dur: 5.6 },
    ]}
    sparks={[
      { x: 470, y: 120, r: 5, dur: 3.4 },
      { x: 1340, y: 150, r: 4, dur: 4.2 },
      { x: 120, y: 330, r: 4.5, dur: 3.8 },
      { x: 1370, y: 690, r: 5, dur: 4.6 },
      { x: 60, y: 700, r: 4, dur: 3.1 },
      { x: 690, y: 60, r: 4.5, dur: 5 },
    ]}
    priority
    floatSeconds={13}
    sizes={SIZES}
    className={FRAME}
  />
);

/** Phone storefront with the mascot pushing a trolley. */
export const EcomArt = (
  <ArtStage
    id="ecom-hero"
    src="/images/ecom-hero.png"
    alt="A phone showing an online store, with the Appoint Digital mascot pushing a shopping trolley"
    w={1341}
    h={1173}
    rings={[
      { cx: 700, cy: 1000, rx: 640, ry: 92, dur: 11 },
      { cx: 700, cy: 1010, rx: 470, ry: 66, dur: 8 },
    ]}
    glows={[
      { cx: 157, cy: 300, r: 110, colour: "#a855f7", dur: 4.4 },
      { cx: 180, cy: 555, r: 105, colour: "#8b5cf6", dur: 5.6 },
      { cx: 1055, cy: 300, r: 105, colour: "#6366f1", dur: 5 },
      { cx: 1180, cy: 640, r: 110, colour: "#d946ef", dur: 4 },
    ]}
    sparks={[
      { x: 905, y: 150, r: 5, dur: 3.4 },
      { x: 1265, y: 205, r: 4, dur: 4.2 },
      { x: 78, y: 700, r: 4.5, dur: 3.8 },
      { x: 1290, y: 860, r: 5, dur: 4.6 },
      { x: 620, y: 60, r: 4, dur: 3.1 },
    ]}
    priority
    floatSeconds={13}
    sizes={SIZES}
    className={FRAME}
  />
);

/** Two phones showing an app dashboard, mascot between them. */
export const MobileArt = (
  <ArtStage
    id="mobile-hero"
    src="/images/mobile-hero.png"
    alt="Two phones showing an app dashboard and analytics screen, with the Appoint Digital mascot between them"
    w={1402}
    h={1122}
    rings={[
      { cx: 690, cy: 560, rx: 648, ry: 452, tilt: -10, dur: 18 },
      { cx: 690, cy: 600, rx: 520, ry: 356, tilt: 8, dur: 13 },
      { cx: 700, cy: 1035, rx: 588, ry: 66, dur: 9 },
    ]}
    sparks={[
      { x: 120, y: 260, r: 5, dur: 3.4 },
      { x: 1310, y: 210, r: 4.5, dur: 4.2 },
      { x: 78, y: 720, r: 4, dur: 3.8 },
      { x: 1340, y: 800, r: 5, dur: 4.6 },
      { x: 700, y: 40, r: 4, dur: 3.1 },
    ]}
    priority
    floatSeconds={13}
    sizes={SIZES}
    className={FRAME}
  />
);

/** Laptop dashboard wired to code, database, cloud and security tiles. */
export const SoftwareArt = (
  <ArtStage
    id="software-hero"
    src="/images/software-hero.png"
    alt="A laptop showing a custom analytics dashboard, wired to code, database, cloud and security tiles"
    w={1402}
    h={1122}
    rings={[
      { cx: 700, cy: 1000, rx: 616, ry: 86, dur: 12 },
      { cx: 700, cy: 1008, rx: 486, ry: 62, dur: 8.5 },
    ]}
    glows={[
      { cx: 128, cy: 268, r: 100, colour: "#8b5cf6", dur: 4.4 },
      { cx: 128, cy: 485, r: 100, colour: "#a855f7", dur: 5.6 },
      { cx: 128, cy: 685, r: 100, colour: "#6366f1", dur: 4.8 },
      { cx: 1272, cy: 280, r: 100, colour: "#6366f1", dur: 5.2 },
      { cx: 1272, cy: 480, r: 100, colour: "#8b5cf6", dur: 4.2 },
      { cx: 1272, cy: 675, r: 100, colour: "#a855f7", dur: 5 },
    ]}
    sparks={[
      { x: 380, y: 120, r: 5, dur: 3.4 },
      { x: 1080, y: 90, r: 4.5, dur: 4.2 },
      { x: 60, y: 880, r: 4, dur: 3.8 },
      { x: 1345, y: 900, r: 5, dur: 4.6 },
    ]}
    priority
    floatSeconds={13}
    sizes={SIZES}
    className={FRAME}
  />
);

/** Laptop marketing dashboard flanked by platform tiles. */
export const MarketingArt = (
  <ArtStage
    id="marketing-hero"
    src="/images/marketing-hero.png"
    alt="A laptop showing a digital marketing dashboard, flanked by platform tiles"
    w={1538}
    h={1022}
    rings={[{ cx: 762, cy: 520, rx: 692, ry: 384, tilt: -8, dur: 17 }]}
    glows={[
      { cx: 265, cy: 200, r: 108, colour: "#6366f1", dur: 4.4 },
      { cx: 265, cy: 420, r: 108, colour: "#3b82f6", dur: 5.6 },
      { cx: 1380, cy: 212, r: 108, colour: "#22d3ee", dur: 5 },
      { cx: 1380, cy: 440, r: 108, colour: "#d946ef", dur: 4.2 },
      { cx: 1378, cy: 655, r: 108, colour: "#f43f5e", dur: 5.4 },
    ]}
    sparks={[
      { x: 700, y: 60, r: 5, dur: 3.4 },
      { x: 120, y: 700, r: 4.5, dur: 4.2 },
      { x: 1480, y: 850, r: 4, dur: 3.8 },
      { x: 60, y: 260, r: 4.5, dur: 4.8 },
    ]}
    priority
    floatSeconds={13}
    sizes={SIZES}
    className={FRAME}
  />
);
