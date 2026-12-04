// make.fun entry for competition u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6
// "Cerita Pendek Terbaik untuk Animasi AI"
//
// The grader runs this program twice with no network, a read-only
// repository at /bot and a writable output directory. Both runs must
// write the same bytes, so the program writes one fixed short story —
// at most 1000 characters — to $MAKEFUN_OUTPUT_DIR/entry.txt and then
// verifies the written file against the gate: UTF-8 text of 1 to 1000
// characters, not only white space.
//
// The story: Bara, an orange cat at an old harbour, waits every night
// for the little girl who once fed him roasted peanuts and tied a red
// ribbon on his neck. Years pass, his fur whitens, the ribbon fades —
// until one stormy night a young woman steps off a ship and opens her
// palm: a handful of roasted peanuts, still warm. That night, for the
// first time, he sleeps with his back to the sea.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STORY =
  "Di dermaga tua, kucing oranye bernama Bara tidur tiap malam di atas gulungan tali, di bawah lampu pelabuhan yang berkedip. Dulu, anak perempuan penjual kacang rebus selalu menyisakan segenggam untuknya, dan mengikatkan pita merah kecil di lehernya \"supaya tidak tersesat\". Suatu musim hujan, anak itu tak datang lagi — keluarganya pindah menyeberang laut. Bara tetap menunggu. Tiap kapal merapat, ia berlari menyusuri dermaga, mengendus setiap pasang kaki kecil yang turun. Tahun berganti. Bulunya memutih, pitanya memudar, langkahnya melambat — tapi ia tak pernah absen. Pada malam badai terakhir, sebuah kapal besar bersandar. Seorang perempuan muda turun, berlutut di depan Bara, dan membuka telapak tangannya: segenggam kacang rebus, masih hangat. Bara menggosokkan kepala ke tangan itu. Malam itu, untuk pertama kalinya, ia tidur membelakangi laut.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const targetPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(targetPath, STORY, "utf8");

const written = readFileSync(targetPath, "utf8");
const chars = [...written].length;

if (written !== STORY) {
  console.error("written file does not match the story");
  process.exit(1);
}

if (chars < 1 || chars > 1000 || written.trim().length === 0) {
  console.error(`gate check failed: ${chars} characters`);
  process.exit(1);
}

console.log(`wrote ${chars} characters to ${targetPath}`);
console.log(written);
