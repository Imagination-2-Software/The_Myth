export type RevealDirection = "bottom" | "left" | "right";

export interface MosaicTile {
  id: string;
  label: string;
  href: string;
  src: string;
  alt: string;
  revealFrom: RevealDirection;
  gridClassName: string;
  sizes: string;
}

export const MOSAIC_TILES: MosaicTile[] = [
  {
    id: "rooftop",
    label: "THE ROOFTOP",
    href: "/experience",
    src: "/images/home/rooftop-final.jpg",
    alt: "The Myth Sky Lounge rooftop seating and evening skyline",
    revealFrom: "bottom",
    gridClassName: "col-span-2 lg:col-span-5 lg:row-span-2 min-h-[320px] lg:min-h-0",
    sizes: "(max-width: 1023px) 100vw, 42vw",
  },
  {
    id: "kitchen",
    label: "THE KITCHEN",
    href: "/menu",
    src: "/images/home/kitchen-final.jpg",
    alt: "Culinary plating at The Myth Sky Lounge",
    revealFrom: "left",
    gridClassName: "col-span-2 lg:col-span-7 min-h-[220px] lg:min-h-0",
    sizes: "(max-width: 1023px) 100vw, 58vw",
  },
  {
    id: "bar",
    label: "THE BAR",
    href: "/menu",
    src: "/images/home/bar-final.jpg",
    alt: "Craft cocktail on marble bar counter at The Myth",
    revealFrom: "bottom",
    gridClassName: "col-span-1 lg:col-span-3 min-h-[200px] lg:min-h-0",
    sizes: "(max-width: 1023px) 50vw, 25vw",
  },
  {
    id: "nightlife",
    label: "AFTER DARK",
    href: "/events",
    src: "/images/home/myth-nightlife.jpg",
    alt: "DJ performance at The Myth Sky Lounge",
    revealFrom: "right",
    gridClassName: "col-span-1 lg:col-span-4 min-h-[200px] lg:min-h-0",
    sizes: "(max-width: 1023px) 50vw, 33vw",
  },
];
