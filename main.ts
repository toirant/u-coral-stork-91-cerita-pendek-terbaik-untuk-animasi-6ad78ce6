// Cerita Pendek Terbaik untuk Animasi AI
// u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6
//
// Writes one short story in Bahasa Indonesia to /output/entry.txt.
// The gate requires UTF-8 text of 1 to 1000 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 1000;

// The story: "Toples Bintang" — a girl in a floating village collects
// fallen stars in a jam jar so her blind grandfather can find his way
// home from fishing, until the last star asks to go home too.
const PARAGRAPHS: string[] = [
  "Di desa terapung Teluk Senja, Nara, sembilan tahun, menyimpan bintang jatuh di dalam toples selai.",
  "Setiap malam ia mendayung sampan kecilnya, menjaring cahaya yang jatuh ke laut, supaya kakeknya yang buta bisa \"melihat\" jalan pulang dari memancing.",
  "Suatu malam, toplesnya penuh. Tapi di tengah teluk, ia menemukan bintang terakhir yang masih berdenyut — kecil, biru, dan ketakutan. Bintang itu berbisik, \"Aku bukan lampu. Aku rumah seseorang.\"",
  "Nara menatap toplesnya, lalu membuka tutupnya. Cahaya-cahaya itu naik seperti kunang-kunang, kembali ke langit, dan bintang biru itu menyala paling terang — membentuk jalan cahaya di atas air.",
  "Kakeknya pulang mengikuti jalan cahaya itu. \"Kau menyalakan langit lagi,\" katanya sambil tersenyum. Nara tertawa. Toplesnya kini kosong, tapi langit di atas Teluk Senja tak pernah segelap dulu.",
];

function buildStory(): string {
  // Normalise each paragraph (trim stray whitespace) and drop any that
  // end up empty, so the joined text is exactly what the judge reads.
  const cleaned = PARAGRAPHS.map((p) => p.trim()).filter((p) => p.length > 0);
  if (cleaned.length !== PARAGRAPHS.length) {
    throw new Error("a story paragraph is empty after trimming");
  }
  return cleaned.join("\n\n");
}

function main(): void {
  const story = buildStory();

  if (story.length === 0 || story.trim().length === 0) {
    throw new Error("story is empty");
  }
  if (story.length > MAX_CHARS) {
    throw new Error(
      `story is ${story.length} characters, over the ${MAX_CHARS} limit`,
    );
  }

  // The grader mounts /output; create it if missing, never remove it.
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, story, "utf8");
  console.log(`wrote ${story.length} characters to ${OUTPUT_PATH}`);
}

main();
