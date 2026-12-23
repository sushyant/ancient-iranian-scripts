# Ancient Iranian Scripts

A web tool that writes any name in Old Persian cuneiform, Avestan and Inscriptional Pahlavi, explains every sign, and saves the result as a picture.

**[Open the tool](https://sushyant.github.io/ancient-iranian-scripts/)** (also [in Persian](https://sushyant.github.io/ancient-iranian-scripts/pe/))

## What it does

- Takes a name in Latin or Persian letters.
- Writes it in three scripts, and in Persian and English too if you want them in the picture.
- Shows the name sign by sign, with the reason for each sign.
- Saves PNG, JPG or SVG. You choose the colours, the size, the background (one colour, a gradient or transparent) and the look of the letters (plain, metal or enamel).
- Has a page about each script, a list of ancient names, and the sources.

The site is in English and Persian. Everything runs in your browser. There is no account and no tracking, and the name you type is not sent anywhere.

## How it works

**1. It finds the sound of the name.** These scripts were written by sound, so the modern spelling is not enough. The tool looks the name up in a list of 578 names with their pronunciation. Different spellings such as Kourosh, Koroosh and Cyrus lead to the same entry. If the name is not in the list, the tool guesses its sound and marks the vowels it is unsure of. You can change any vowel.

**2. It looks for an ancient spelling.** 69 of the names have a recorded form in the Achaemenid inscriptions, the Avesta or Sasanian texts. For these the tool uses the recorded spelling, and you can switch to the modern sound.

**3. It applies the rules of the script.** Every other name is spelled by rule:

| Script | Direction | How it writes |
| --- | --- | --- |
| Old Persian cuneiform | left to right | A consonant sign already holds a short a. Some consonants have a special sign before i or u. n and m are left out before most consonants, as in the inscriptions; you can turn this off. |
| Avestan | right to left | An alphabet with a letter for each vowel. Inside a word, y and v are written with two letters. |
| Inscriptional Pahlavi | right to left | Short a is not written. One letter can stand for several sounds, so p is also f, and r is mostly written l. |

**4. It draws the picture.** The signs are drawn as outlines, so they look the same on every device, even without a font for these scripts. Metal and enamel letters are lit with WebGL 2. Where that is missing, the processor draws the same picture more slowly.

### Example: Darius

| Script | Signs | Reading | Where the spelling comes from |
| --- | --- | --- | --- |
| Old Persian | 𐎭𐎠𐎼𐎹𐎺𐎢𐏁 | d-a-r-y-v-u-š | the inscriptions |
| Avestan | 𐬛𐬁𐬭𐬌𐬌𐬏𐬱 | d ā r i i ū š | the rules, from the modern sound |
| Pahlavi | 𐭣𐭠𐭫𐭩𐭥𐭱 | d ʾ l y w š | the rules, from the modern sound |

If you see empty boxes in this table, your device has no font for that script. The tool itself does not need one.

## How far you can trust the spelling

A modern name has no ancient spelling. What you get is its present sound, written by the rules of an old script. Some sounds have no sign in these scripts and take the nearest one, and the page tells you when that happens.

Book Pahlavi, the joined script of the Zoroastrian books, is not in Unicode. The tool writes the script of the rock inscriptions instead.

If you want to engrave or tattoo a name, ask a specialist first.

## Run it on your computer

The site is made with [Astro](https://astro.build). You need Node.js 22.12 or newer.

```
npm install
npm run dev
```

Open the address that the terminal shows. `npm run build` writes the finished site to `dist/`.

| Folder | What is in it |
| --- | --- |
| `src/engine/` | the name list, how a name is read, and the rules of each script |
| `src/studio/` | drawing the picture and writing the files |
| `src/scripts/` | what happens on the pages in the browser |
| `src/pages/`, `src/views/`, `src/components/`, `src/layouts/` | the pages, English at the root and Persian under `/pe/` |
| `src/copy/` | the texts of the pages, in both languages |
| `src/data/`, `src/assets/`, `src/styles/`, `public/` | letter shapes, fonts, styles and flags |

## Licence

Copyright (c) 2026 [Sushyant John Watkinson](https://sushyant.com)

You may use the tool and do what you like with the pictures you make, also commercially. You may not change the project, share a changed version or reuse its parts. This is not an open source licence. The full text is in [LICENSE](LICENSE).

The fonts have their own licence: [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
