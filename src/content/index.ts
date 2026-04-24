import lessonData from "./birds/lessons.json";
import mediaData from "./birds/media.json";
import speciesData from "./birds/species.json";
import { Collection, Lesson, Media, ResolvedMedia, Species } from "../types/domain";

const collection: Collection = {
  id: "birds-europe",
  title: "Common Garden Birds",
  type: "bird",
};

const assetRegistry: Record<string, number> = {
  "birds/robin_1.jpg": require("../../assets/birds/robin_1.jpg"),
  "birds/robin_song_1.ogg": require("../../assets/birds/robin_song_1.ogg"),
  "birds/blackbird_1.jpg": require("../../assets/birds/blackbird_1.jpg"),
  "birds/blackbird_song_1.ogg": require("../../assets/birds/blackbird_song_1.ogg"),
  "birds/blue_tit_1.jpg": require("../../assets/birds/blue_tit_1.jpg"),
  "birds/blue_tit_song_1.ogg": require("../../assets/birds/blue_tit_song_1.ogg"),
  "birds/great_tit_1.jpg": require("../../assets/birds/great_tit_1.jpg"),
  "birds/great_tit_song_1.mp3": require("../../assets/birds/great_tit_song_1.mp3"),
};

export function getCollection(): Collection {
  return collection;
}

export function getSpecies(): Species[] {
  return speciesData as Species[];
}

export function getLessons(): Lesson[] {
  return lessonData as Lesson[];
}

export function getMedia(): ResolvedMedia[] {
  return (mediaData as Media[]).map((item) => ({
    ...item,
    assetModule: assetRegistry[item.assetPath],
  }));
}
