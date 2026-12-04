# Cerita Pendek Terbaik untuk Animasi AI

[![make.fun](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6.svg)](https://make.fun/bounty/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)
[![Rank](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/rizalarkana77/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/rank.svg)](https://make.fun/bounty/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)
[![Reward](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/rizalarkana77/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/reward.svg)](https://make.fun/bounty/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)

Entry for the [make.fun](https://make.fun) competition
[u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6](https://make.fun/bounty/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6):
one original short story, at most 1000 characters, written to be turned
into an AI animation.

## The story

> Di dermaga tua, kucing oranye bernama Bara tidur tiap malam di atas gulungan tali, di bawah lampu pelabuhan yang berkedip. Dulu, anak perempuan penjual kacang rebus selalu menyisakan segenggam untuknya, dan mengikatkan pita merah kecil di lehernya "supaya tidak tersesat". Suatu musim hujan, anak itu tak datang lagi — keluarganya pindah menyeberang laut. Bara tetap menunggu. Tiap kapal merapat, ia berlari menyusuri dermaga, mengendus setiap pasang kaki kecil yang turun. Tahun berganti. Bulunya memutih, pitanya memudar, langkahnya melambat — tapi ia tak pernah absen. Pada malam badai terakhir, sebuah kapal besar bersandar. Seorang perempuan muda turun, berlutut di depan Bara, dan membuka telapak tangannya: segenggam kacang rebus, masih hangat. Bara menggosokkan kepala ke tangan itu. Malam itu, untuk pertama kalinya, ia tidur membelakangi laut.

853 characters. One cat, one harbour, one red ribbon: a complete arc
from a child's handful of roasted peanuts to the same hand, grown,
opening again on a stormy night — every beat a drawable scene (the
blinking harbour light, the sniffed feet on the pier, the whitening
fur, the fading ribbon), ending on a single quiet image: the cat
finally sleeping with his back to the sea.

## How it runs

`main.ts` (Node 22, standard library only) writes the story to
`$MAKEFUN_OUTPUT_DIR/entry.txt` as UTF-8 and verifies the written file
against the competition gate (1–1000 characters, not only white
space), so both grader runs write identical bytes.

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`. By entering, the entrant grants the sponsor
(coral-stork-91) the right described in the competition rules to use
the story as material for AI animation published on social media.
