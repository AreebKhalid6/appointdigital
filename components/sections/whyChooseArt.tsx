import { ArtStage } from "@/components/ui/ArtStage";
import { GlobeArt } from "@/components/ui/GlobeArt";

/*
 * The supporting artwork for the "Why Choose" band, where a page has a second
 * render to spend on it. Rings and glows are measured in each render's own
 * pixel grid, as everywhere else.
 */

/** The globe panel from the website-design design. */
export const GlobeCard = (
  <div className="overflow-hidden rounded-[18px] border border-white/[0.07] bg-gradient-to-br from-[#0d0a26] to-[#05050f] p-3">
    <GlobeArt />
  </div>
);

/** Laptop storefront beside a trolley. */
export const StoreArt = (
  <ArtStage
    id="ecom-store"
    src="/images/ecom-store.png"
    alt="A laptop showing an online storefront beside a shopping trolley"
    w={1447}
    h={1087}
    rings={[
      { cx: 720, cy: 935, rx: 660, ry: 84, dur: 12 },
      { cx: 720, cy: 945, rx: 500, ry: 62, dur: 8.5 },
    ]}
    glows={[
      { cx: 222, cy: 262, r: 110, colour: "#6366f1", dur: 4.6 },
      { cx: 186, cy: 570, r: 110, colour: "#a855f7", dur: 5.4 },
      { cx: 1172, cy: 730, r: 120, colour: "#d946ef", dur: 4.2 },
    ]}
    floatSeconds={15}
    sizes="(min-width: 1024px) 30rem, 80vw"
  />
);

/** Branded bag, guidelines book, cards and cup. */
export const StationeryArt = (
  <ArtStage
    id="brand-stationery"
    src="/images/brand-stationery.png"
    alt="Branded shopping bag, brand guidelines book, business cards and cup"
    w={1536}
    h={1024}
    rings={[
      { cx: 770, cy: 632, rx: 700, ry: 318, dur: 14 },
      { cx: 770, cy: 646, rx: 566, ry: 246, dur: 10 },
    ]}
    sparks={[
      { x: 120, y: 190, r: 5, dur: 3.5 },
      { x: 1420, y: 240, r: 4.5, dur: 4.3 },
      { x: 1400, y: 830, r: 4, dur: 3.2 },
      { x: 90, y: 760, r: 4.5, dur: 5 },
    ]}
    floatSeconds={15}
    sizes="(min-width: 1024px) 32rem, 90vw"
  />
);
