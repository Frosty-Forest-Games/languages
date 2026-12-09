# 🇪🇸 Spanish Audio: Problem, Fix and Phased Plan

> **For Claude Code:** This replaces §8 (Audio) of `05-spanish.md`. Read all of it before
> changing anything. The owner doesn't speak Spanish, so he can't judge accents himself. That's
> why this plan relies on checks that don't depend on his ear.

---

## 1. The problem

The owner reports that **every Spanish variant sounds identical**. The 🇪🇸 Spain, 🇲🇽 Mexico,
🧉 Argentina (and so on) audio for the same word all sound like the same standard pronunciation,
possibly the same recording played slightly differently. Real variants differ clearly, for example:

- cerveza: Spain says "ther-VEH-tha", Latin America says "ser-VEH-sa"
- calle / yo: Argentina says "KAH-sheh" / "sho", most others say "KAH-yeh" / "yo"
- ¿cómo estás?: the Caribbean and Chile drop or soften the s ("¿cómo ehtá?")
- jugo / ajo: Spain has a harsh throat "kh", Latin America a soft "h"

### Step 1: diagnose before fixing

Find out which of these is happening and **report the cause to the owner in plain words**:

1. **Browser speech instead of real files?** Check if the app uses the browser's built-in voice
   (`speechSynthesis`) with only the pitch or speed changed per variant. That would explain
   "the same audio played slightly differently". Browser voices must **not** be used.
2. **Same voice for every variant?** Check the audio generation script. Does each variant really
   send a different Azure voice name (for example `es-ES-…`, `es-AR-…`)? Or does it fall back to
   one default voice?
3. **Same file copied?** Compare the audio files of a few words across variants (file sizes,
   checksums). If the variants' files are byte-for-byte identical, they are copies.
4. **Wrong file played?** Check that the app actually plays `<id>.<variant>.mp3` for the tapped
   row, and not always the main variant's file.

**Result (Phase 10b, December 2026):** not 1, 3 or 4. The app plays real MP3 files and never the
browser's voice; each variant's files were made by its own Azure voice (es-ES Elvira / Álvaro,
es-MX Dalia / Jorge, es-CU Belkys / Manuel, es-CO Salomé / Gonzalo, es-AR Elena / Tomás, es-CL
Catalina / Lorenzo); no two variants' files are the same (cerveza: six different files); and the
app plays `<id>.<variant>.mp3` for the tapped row. So it's 2 in a milder form: the voices are
different, but they don't produce their regional features clearly enough to hear. The voice test
(Phase B) will show which features each voice really has.

Fix whatever is wrong. **Remove all fake variant audio** (pitch/speed tweaks, copies) and hide
variant audio buttons until real audio exists.

---

## 2. New approach: phased audio

### Phase A: one standard voice (now)
- Generate audio for **one variant only: 🇪🇸 Spain** (`es-ES`; the owner's choice, December 2026).
  It is a single setting (`audioStandard` in the language config), so the standard can easily be
  switched to another variant later.
- The main card plays this audio. **The variant comparison rows show no 🔊 button yet** (text,
  IPA and sound-alikes only). If the user's main variant isn't Spain, show a small note:
  "Audio: Spanish from Spain".
- The "which variant is this?" quiz type stays off until variant audio returns (and quiz work comes
  last anyway: master plan §10).

Phases B–D are for later; the owner will come back to them (December 2026).

### Phase B: voice test, a pilot with ~30 test words
Before generating anything at scale, **test whether each Azure voice actually produces its
variant's features**:

1. Get Azure's **current list of Spanish voices** from its voices API, and save it to
   `scripts/voices-es.json`. Candidates per variant:

   | Variant | Locales |
   |---|---|
   | 🇪🇸 | es-ES |
   | 🇲🇽 | es-MX |
   | 🌴 | es-CU, es-PR, es-DO, es-VE |
   | 🏔 | es-CO, es-PE, es-EC, es-BO |
   | 🧉 | es-AR, es-UY |
   | 🇨🇱 | es-CL |

2. Generate the **test word list** below with every candidate voice. Each word is a "shibboleth":
   it reveals one feature.

   | Feature | Test words |
   |---|---|
   | th vs s | cerveza, gracias, zapato, cinco, plaza |
   | y vs sh | calle, yo, pollo, playa, llamar |
   | s dropping | ¿cómo estás?, los niños, mismo, fiesta |
   | harsh vs soft j | jugo, ajo, gente, México |
   | dropped d | cansado, terminado, nada |
   | Caribbean r/l | puerta, verdad, comer |
   | voseo melody (as a phrase) | "¿Vos qué querés?", "Vení acá" |

3. Write a **voice report** (`docs/voice-report-es.md`): for each variant, which features the
   voice really produces (✅ / ❌ / ❓). Back the report up with objective checks where
   possible: for example, run a speech-recognition / phoneme check on the files, or compare the
   audio of "cerveza" between es-ES and es-MX (they must differ).
4. Put the test files into a simple **hidden "Audio lab" screen** in the app: the test words
   in a grid, with one 🔊 per variant. The owner can then listen side by side and play it for a
   Spanish-speaking friend.

### Phase C: fix the gaps
For each ❌ in the voice report, try these fixes in order:

1. **SSML phoneme override:** Azure accepts `<phoneme alphabet="ipa" ph="…">`. Feed it the
   card's variant IPA (for example `/ˈka.ʃe/` for 🧉 calle), so the voice says the regional sound.
   Re-test with the pilot list.
2. **Another voice or provider:** try other voices for that locale, or ElevenLabs, and compare.
3. **Real human recordings for the key words:**
   - **Wikimedia Commons / Wiktionary / Lingua Libre:** free, openly licensed pronunciation
     recordings, often labelled by country (for example "Audio (Argentina)"). Respect the license
     and store the attribution (author + license) in an `audio-credits.json`, shown on a Credits screen.
   - **Forvo:** native recordings labelled by country. Using them needs a paid API/licence, so
     check the terms before using any.
   - **A native speaker:** for example a paid tutor on italki/Preply, recording the Reading
     section's comparison words. Each recording goes in as `<id>.<variant>.mp3` (the manual
     replacement already supported).
4. If a feature still can't be produced well, **leave that variant's button hidden** for those
   words, rather than playing a misleading pronunciation.

### Phase D: roll out
Only after the pilot passes, generate variant audio in this order:

1. The Reading section's **"How the variants sound"** deck
2. **"Same thing, different words"** and regional slang (`onlyIn` cards)
3. Learn First
4. Everything else

**Save cost:** generate a variant's audio **only when that variant's text or IPA differs** from the
standard. For identical words, reuse the standard file, and the row shows "same as 🇪🇸".

---

## 3. Keeping track (applies to every language)

- **Audio manifest:** `audio/manifest.json` records for every file: the text sent, the language,
  variant, provider, voice name, whether SSML phonemes were used, the date, and
  `status: unchecked | ok | wrong`. This makes "which voice made this file?" answerable.
- **🚩 "Report audio" button**, small, in the card's ⋯ menu. It marks the file as `wrong` (saved
  locally) and adds it to an exportable list, so the owner can hand it to Claude Code: "regenerate these".
- `scripts/generate-audio` gets options: `--lang es --variant cl --only-missing --only-different --dry-run`.
  `--dry-run` prints the number of files and characters before spending anything.

---

## 4. Note on cost

Generating audio mostly uses the **Azure free monthly character allowance**, not Claude
tokens. Claude Code only writes and runs the script. To keep both low anyway: pilot first,
generate only what differs, use `--dry-run` to see the size before generating, and work in batches.
