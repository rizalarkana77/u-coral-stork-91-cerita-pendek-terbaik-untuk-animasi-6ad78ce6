// Cerita Pendek Terbaik untuk Animasi AI — entry program.
// Writes one short story (UTF-8, 1-1000 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const story = [
  "Di teater boneka yang tutup sepuluh tahun lalu,",
  "tinggal marionet kayu bernama Lila, tergantung miring di panggung gelap —",
  "satu talinya putus, jadi tariannya selalu condong ke kiri,",
  "seperti bunga menghadap jendela yang salah.",
  "Tiap tengah malam, cahaya bulan jatuh lewat celah atap bak lampu sorot,",
  "debu beterbangan jadi bintang kecil,",
  "dan Lila berlatih: berputar, membungkuk, melambai",
  "kepada kursi kosong yang tak pernah bertepuk tangan.",
  "Suatu malam hujan, seorang anak mengintip dari jendela retak.",
  "Lila menari lebih sungguh-sungguh dari biasanya —",
  "berputar tiga kali meski miring, membungkuk dalam-dalam.",
  "Anak itu bertepuk tangan pelan, sendirian, di bawah hujan.",
  "Tepuk tangan pertama yang Lila dengar dalam sepuluh tahun.",
  "Keesokan paginya, di ambang jendela retak itu,",
  "tergeletak seutas benang baru, digulung rapi, basah oleh hujan —",
  "hadiah dari penonton pertamanya.",
  "Malam berikutnya, Lila menari tegak untuk pertama kalinya.",
  "Saat ia membungkuk,",
  "tangan kecil di balik kaca bertepuk paling keras.",
].join(" ");

const chars = [...story].length;
if (chars < 1 || chars > 1000 || story.trim().length === 0) {
  throw new Error(`gate failed: ${chars} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), story, "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
