import type { CreativeTemplate } from "../types.ts";

type GalleryTemplate = CreativeTemplate & {
  preview: string;
  credit: string;
  source: string;
};

export const templates: GalleryTemplate[] = [
  {
    id: "neon-alley", title: "Neon Shinjuku", category: "Cinematic", tool: "text-to-video",
    prompt: "A neon lit street in Shinjuku at night, slow forward camera movement, glowing signs and passing traffic.",
    aspectRatio: "16:9", durationSeconds: 5, blurb: "A lively city street after dark.",
    swatch: "", preview: "/templates/neon.jpg", credit: "Wikimedia Commons · CC0",
    source: "https://commons.wikimedia.org/wiki/File:Shinjuku_-_Shinjuku255.jpg",
  },
  {
    id: "product-orbit", title: "Morning coffee", category: "Lifestyle", tool: "text-to-video",
    prompt: "A warm cup of coffee on a table, delicate steam rising, slow camera orbit, soft morning light.",
    aspectRatio: "16:9", durationSeconds: 5, blurb: "A gentle movement around a coffee cup.",
    swatch: "", preview: "/templates/coffee.jpg", credit: "Kurt Kaiser · CC0",
    source: "https://commons.wikimedia.org/wiki/File:Coffee_in_a_mug.jpg",
  },
  {
    id: "north-light", title: "Alpine lake", category: "Landscape", tool: "text-to-image",
    prompt: "A tranquil mountain lake reflecting rugged peaks, clear daylight, detailed landscape photography.",
    aspectRatio: "16:9", blurb: "A clear mountain reflection.",
    swatch: "", preview: "/templates/mountain.jpg", credit: "Bonnie Moreland · CC0",
    source: "https://commons.wikimedia.org/wiki/File:Lake_Mountain_Landscape.jpg",
  },
  {
    id: "concrete-dusk", title: "Lake at dusk", category: "Landscape", tool: "text-to-image",
    prompt: "A mountain lake at dusk, soft fading light over the water, atmospheric landscape photography.",
    aspectRatio: "16:9", blurb: "Quiet mountain scenery in evening light.",
    swatch: "", preview: "/templates/dusk.jpg", credit: "Wikimedia Commons · CC0",
    source: "https://commons.wikimedia.org/wiki/File:Mountain_Lake_Dusk.jpg",
  },
  {
    id: "ink-macro", title: "Flower macro", category: "Nature", tool: "text-to-image",
    prompt: "Macro photograph of a flower, delicate petals in crisp detail, soft background, natural light.",
    aspectRatio: "1:1", blurb: "A close view of petals and texture.",
    swatch: "", preview: "/templates/flower.jpg", credit: "LorelMan · CC0",
    source: "https://commons.wikimedia.org/wiki/File:Flower_photo_normal.jpg",
  },
  {
    id: "earth-from-space", title: "Earth from space", category: "Space", tool: "text-to-image",
    prompt: "The blue Earth seen from space, swirling clouds over oceans and continents, realistic planetary photography.",
    aspectRatio: "1:1", blurb: "A view of our planet from orbit.",
    swatch: "", preview: "/templates/earth.jpg", credit: "NASA / GSFC / NOAA / USGS · Public domain",
    source: "https://commons.wikimedia.org/wiki/File:Nasa_blue_marble.jpg",
  },
];

export function templateById(id: string): GalleryTemplate | undefined {
  return templates.find(template => template.id === id);
}
