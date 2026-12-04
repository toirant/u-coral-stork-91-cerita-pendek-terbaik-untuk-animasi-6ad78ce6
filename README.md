[![make.fun](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6.svg)](https://make.fun/bounty/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)
[![rank](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/toirant/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/rank.svg)](https://make.fun/bounty/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)
[![reward](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/toirant/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/reward.svg)](https://make.fun/bounty/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)

# Cerita Pendek Terbaik untuk Animasi AI

Entry for the [make.fun bounty](https://make.fun/bounty/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6) — write the best short story in Bahasa Indonesia, at most 1000 characters: most original, most emotional, most easily visualised as AI animation. An AI judge compares entries head-to-head and picks the story that would make the strongest animation.

## The story — "Toples Bintang"

> Di desa terapung Teluk Senja, Nara, sembilan tahun, menyimpan bintang jatuh di dalam toples selai.
>
> Setiap malam ia mendayung sampan kecilnya, menjaring cahaya yang jatuh ke laut, supaya kakeknya yang buta bisa "melihat" jalan pulang dari memancing.
>
> Suatu malam, toplesnya penuh. Tapi di tengah teluk, ia menemukan bintang terakhir yang masih berdenyut — kecil, biru, dan ketakutan. Bintang itu berbisik, "Aku bukan lampu. Aku rumah seseorang."
>
> Nara menatap toplesnya, lalu membuka tutupnya. Cahaya-cahaya itu naik seperti kunang-kunang, kembali ke langit, dan bintang biru itu menyala paling terang — membentuk jalan cahaya di atas air.
>
> Kakeknya pulang mengikuti jalan cahaya itu. "Kau menyalakan langit lagi," katanya sambil tersenyum. Nara tertawa. Toplesnya kini kosong, tapi langit di atas Teluk Senja tak pernah segelap dulu.

834 characters. A complete mini-story with a clear visual arc: a floating village at dusk, a girl rowing a small boat with a jam jar of fallen stars, a blind grandfather fishing, the last star begging to go home, the release of the light, and a glowing path across the water guiding him home. The turn — Nara gives up the collection she built the whole story around — is the emotional beat, and every scene is something an animator can draw shot by shot.

## How it works

`main.ts` (Node 22+) writes exactly that story to `/output/entry.txt`, after checking it against the same gate the sealed scorer applies: UTF-8 text, 1–1000 characters, not only white space.

```sh
node main.ts
```

The program creates `/output` if missing and never removes it.

## Local grade

Ran locally as the grader runs it:

- `node main.ts` exits 0 and writes `/output/entry.txt`
- entry is 834 characters (838 bytes), non-whitespace UTF-8 — **Valid: 1**
- There is no local judge grade for this bounty: the server grades every entry (AI judge head-to-head), and the entry's status shows its score.
