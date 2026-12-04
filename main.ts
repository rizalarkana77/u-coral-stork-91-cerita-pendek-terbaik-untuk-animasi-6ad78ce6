import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const story =
  'Di desa nelayan yang lautnya surut selamanya, Nara kecil melipat perahu kertas dari surat terakhir ayahnya — ayah yang berlayar dan tak pernah kembali. Setiap malam ia meletakkan perahu itu di dasar laut yang retak dan berbisik, "Berlayarlah." Suatu malam, angin mengangkatnya — bukan ke laut yang hilang, melainkan ke langit. Perahu kertas itu melaju di antara bintang, meninggalkan jejak cahaya perak, dan dasar laut yang kering memantulkan langit seperti air. Nara berlari bertelanjang kaki mengikutinya, sampai perahu itu mengecil jadi satu bintang baru. Dari kejauhan terdengar suara ayah: "Aku pulang lewat jalan yang kau buat." Nara tersenyum. Laut boleh hilang, tapi pelayaran tak pernah berhenti — ia hanya berganti langit.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), story + "\n", "utf8");
