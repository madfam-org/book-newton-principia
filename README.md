# Isaac Newton, *The Mathematical Principles of Natural Philosophy*: the Definitions, the Laws of Motion, and Sections I to III of Book I

The manuscript of an edition for the web: 65 pieces and 33 figures that move. English.

## Where the words come from

- *The Mathematical Principles of Natural Philosophy*, translated by Andrew Motte, London, 1729. It starts from the transcription at Wikisource, which that site offers under CC BY-SA 4.0, read line by line against images of the print.

The page [`nodes/np-900.md`](nodes/np-900.md) tells the reader what is here and what is not, how the text was made, and what was
printed wrong and stays.

## What is in the folders

| Path | What it is |
|---|---|
| `work.yaml` | The title, the languages, the authors and translators, the order of the contents |
| `nodes/` | One file for each piece |
| `figures/` | Each figure with its page, its code and its still drawings. Made by `workshop/build.sh` |
| `references.json` | The books and scans that are cited, in CSL-JSON |
| `workshop/` | The source of the figures, and the kit that makes them |

`workshop/build.sh` makes the figures again. `node workshop/figkit/every.mjs . 30` then draws each one in many of its states and
says whether anything is missing.

The edition is made by MADFAM's publishing platform, which reads this folder as it is, at one exact commit.

## Rights

The named authors and translators died in or before 1925, and the printed books came out before 1931: the words are in the public domain
in Mexico and in the United States. The figures, their code, the captions and the notes of this edition are MADFAM's. No licence has
been chosen for them yet, so all rights in them are reserved.
