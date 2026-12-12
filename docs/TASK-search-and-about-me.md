# TASK: 🔍 Search + 🙋 About me

> **For Claude Code:** two additions. Do **one session at a time** (§4). Read `CLAUDE.md`,
> `docs/00-APP-PLAN.md` and the language's docs file first. Keep the existing names and rules
> (📦 Archive / Restore, the start row In order / Random / ⭐ only, Star / Pack, `cards.<lang>.…`
> keys, 📖 Forms, "Also said", 👂, concept ids, the language-name rule from `TASK-fill-all-languages.md` §4).

---

## Part 1: 🔍 Search (shared feature, all languages)

- **Entry point:** a 🔍 icon in the top bar, on every screen of a language. It opens a search screen
  with the keyboard ready.
- **Scope:** the **current language only**, across **all categories and decks**.
- **Filter tabs:** **All · Words · Phrases**, plus Letters / Reading where the language has them.
  If search is opened from the Words tab, it starts on Words; from the Phrases tab, on Phrases.
- **What it matches:** the target-language text, `en`, `ru`, the "Also said" variants, verb
  **forms** (every row of the 📖 Forms tables, so "წავედი" finds "to go"), story-card sentences
  (Part 2), and the user's own pack names.
- **How it matches:** live as you type, ignoring case, accents and diacritics (e.g. "zolty" finds
  "żółty", "cafe" finds "café"). Matches at the start of a word rank first. Exact matches first.
- **Results list:** each result shows the text, the EN / RU translation, a small type icon
  (word / verb / phrase / story) and its **category name**, plus ⭐ / 📌 / 📦 markers if they apply.
  Archived cards are included, with 📦.
- **Tapping a result** opens the full card, with all the usual controls (🔊, Star, Pack, Archive /
  Restore, 📖 Forms). Back returns to the results with the query kept.
- **Empty states:** "No results". Number-practice cards are not searchable (they're generated).
- **Speed:** build a small search index when a language loads. It must stay instant on a phone.
- Build it **once in shared code**, and add it to the new-language checklist.

---

## Part 2: 🙋 About me

### 2.1 Structure
- A new category, **🙋 About me**, in **both Words and Phrases**, pinned near the top (after
  Learn First, before the normal category grid). It has the sub-decks in §2.4 plus **"All about me"**.
- **Levels:** every About me card has `level: 1 | 2 | 3`:
  - **1, "In one sentence":** short, simple statements
  - **2, "A bit more":** one or two explaining sentences
  - **3, "The full story":** 📜 story cards (§2.2)
- In About me decks, the start row gets small **Level chips: 1 · 2 · 3 · All** (multi-select,
  default All). "In order" goes Level 1 → 2 → 3.
- **Words** holds the vocabulary (§2.5). **Phrases** holds the Level 1–2 sentences and the Level 3 stories.
- Every card gets a **concept id** (`me-…`) so the same card exists in every language (§3).

### 2.2 New card type: 📜 story card
- A short paragraph of **3–6 simple sentences**, meant to be said as one little speech.
- The card shows the whole paragraph in the target language, with the EN / RU translation below
  (collapsible). Each sentence is tappable: it shows that sentence's sound-alikes, translation and
  breakdown, and plays its audio.
- **▶ Play all** plays the sentences one after another.
- Test mode: show the target-language paragraph only, then Reveal. Quiz: skip story cards (or
  "which sentence means…?" if it's cheap).
- Build it in shared code (other content may use it later).

### 2.3 Rules for the content
- **The English below is the source text.** Every language gets the **same cards**, translated
  naturally, not word for word. Keep sentences short and speakable; split long ones.
- **Privacy: no numbers about the owner.** Name, age and durations use **blanks** (`___`), with a
  note in `context` on how to fill them in ("Меня зовут ___" → say your name). The "15 years" and
  "13 years" of work experience are fine to keep.
- **Game-industry words:** use the words people in that country actually say. They're often
  English loanwords (escape room, quest, game designer). Mention alternatives in `context`
  (e.g. Russian «квест», «квест-комната»).
- **Names** (directors, authors, games, books) are written the way that language normally writes
  them (Georgian script for Georgian, etc.), with the original name in the `context`.
- **"The language I'm learning":** in each language, "I'm learning Georgian" becomes "I'm learning
  [that language]" where it means "this language", and stays as named in the list sentences.
- Polite / neutral register. Use the 1st-person **masculine** forms where the grammar needs a gender.
- All cards `verified: false`, with audio, and the usual pronunciation fields.

### 2.4 Phrases and stories (source text)

#### 👋 Who I am
- L1: My name is ___. · I'm ___ years old. · I was born in Russia. · I live in Tbilisi. · I'm married. ·
  I have Georgian roots. · My family is from Georgia, Poland, Latvia and Russia. · I lived in Poland
  for ___ years.
- L2: My father's side of the family is from Georgia. · My mother's side is from Poland, Latvia and
  Russia. · My wife and I met at school. · We've been together for ___ years. · We've been married for
  ___ years. · I moved to Georgia ___ years ago. · I really like living here.
- L3 📜 **"My roots":** I was born in Russia. But my family comes from different countries. My
  father's family is from Georgia. My mother's family is from Poland, Latvia and Russia. I lived in
  Poland for ___ years. Now I live in Tbilisi.
- L3 📜 **"My wife":** I'm married. My wife and I met at school. We were school sweethearts. We've
  been together for many years.

#### 💼 My work
- L1: I'm a game designer. · I'm a writer. · I'm a voice actor. · I make games. · I make puzzle
  games. · I make escape rooms. · I work in the games industry.
- L2: I've worked in games for 15 years. · For the last 13 years, I've designed puzzle adventures.
  · I design the puzzles and write the story. · I also voice the characters. · I work on many kinds
  of games. · I can make any kind of game, but puzzles are my specialty.
- L3 📜 **"What I do":** I'm a game designer, a writer and a voice actor. I mostly make puzzle
  adventure games. I come up with the puzzles and decide what the players will do. I also write the
  story. And sometimes you can hear my voice in the game.
- L3 📜 **"How I started":** I've worked in games for fifteen years. I started as a writer on a
  browser game, an online RPG. I created the world, the map, the monsters and the characters. I
  wrote the dialogue. Then I moved into puzzle design, and I've been doing it ever since.

#### 🧩 Escape rooms and puzzle games
- L1: Do you know what an escape room is? · It's a puzzle game in a real room. · I also make board
  games. · I make city quests. · I make detective games.
- L2: Players are locked in a room. · They have one hour to get out. · To get out, they solve
  puzzles. · The room looks like a castle or a spaceship. · Each game has a story. · The players
  play characters. · In a city quest, you walk around the city and solve puzzles. · In a live-action
  game, actors play with you. · My tabletop games are mostly investigations. · The game is a folder
  with documents, photos and evidence. · The players have to find out who the killer is.
- L3 📜 **"What is an escape room?":** An escape room is a game in a real place. The room is
  designed to look like something: a medieval castle or a spaceship. The players are locked inside,
  and they usually have one hour. They play characters in a story. To win, they solve puzzles: they
  find a treasure, disarm a bomb or land the spaceship.
- L3 📜 **"A detective game in a folder":** One kind of game I make is an investigation. The game is
  a folder full of documents, photographs and evidence. The players read everything and examine the
  clues. Then they figure out who the killer is.
- L3 📜 **"The monster hunter":** In one of my games, a monster hunter has disappeared. You have his
  notes from his hunting journal. You follow his steps and find out what happened to him. In the end,
  you discover that a werewolf took him.

#### ✍️ Writing and game design
- L1: I write stories for games. · I create game worlds. · I write dialogue. · I design puzzles. · I
  design quests. · I also write fantasy.
- L2: I create the world, its history and its characters. · I invent monsters, religions and maps. ·
  I do narrative design. · I design gameplay and game systems. · I've worked on video games, mobile
  games, VR and AR games, and browser games. · My favourite genre is RPG. · I'd love to make an RPG one day.
- L3 📜 **"A game writer's job":** As a game writer, I create the concept of the game. I build the
  world: its map, its history and its religions. I invent the characters and the monsters. I write
  the dialogue and the story. Narrative design is more than writing: it's how the story works inside the game.
- L3 📜 **"My dream project":** I make puzzle games, but my favourite genre is RPG. I play a lot of
  computer RPGs. If I ever get the chance to design or write an RPG, it will be a lot of fun.

#### 🎙 Voice acting
- L1: I'm a voice actor. · I voice characters in games. · You can hear my voice in escape rooms. ·
  Sometimes I appear on video too.
- L2: I've voiced ghosts, demons and wizards. · I've voiced cops, professors and elves. · My first
  role was the Grinch. · I once voiced the spirit of Edgar Allan Poe. · In some games, I greet the
  players on video and tell them the story. · In one game, I play an FBI hacker.
- L3 📜 **"My strangest roles":** I've voiced many strange characters. A ghost of an evil grandfather.
  A demon. A serial killer. The spirit of Edgar Allan Poe, whom the players talk to. My very first
  role was the Grinch who stole Christmas.

#### 🎲 D&D and my channel
- L1: Do you know Dungeons & Dragons? · I make funny videos about D&D. · I have a YouTube channel. ·
  I'm also on TikTok and Instagram. · I write D&D adventures.
- L2: D&D is a tabletop role-playing game. · The players sit around a table and play characters. ·
  The game master tells the story. · The dice decide if you succeed. · I sell my adventures on
  Kickstarter. · My videos are comedy sketches.
- L3 📜 **"What is D&D?":** Dungeons & Dragons is a tabletop role-playing game. The players sit
  around a table and play heroes on a quest. The game master tells the story and plays everyone else
  in the world. The players can try anything they want, not just what a computer allows. The dice
  decide whether they succeed.
- L3 📜 **"My D&D work":** I make comedy sketches about D&D for YouTube, TikTok and Instagram. I also
  write D&D adventures. I create the story, the enemies and the puzzles. Then I sell the adventures on Kickstarter.

#### 🎮 My interests
- L1: I love video games. · I love board games. · I love films. · I'm a cinephile. · I read a lot. ·
  I love science fiction and fantasy. · I play the ukulele. · I'm learning to juggle.
- L2: I play board games with friends. · I like everything from B-movies and horror to art-house
  cinema. · I like going to film festivals. · I grew up reading science fiction. · I write fantasy
  myself. · I learn songs in languages I don't speak. · A native speaker helps me with the
  pronunciation. · I can sing songs in Latvian, Armenian, Spanish, Italian and German.
- L3 📜 **"Songs in other languages":** I play the ukulele. I like learning songs in languages I
  don't speak. I find someone who speaks the language. They record the words for me, one by one.
  Then I learn the song. Now I can sing in Latvian, Armenian, Spanish, Italian and German.

#### 🌍 My languages
- L1: I speak Russian, English, Polish and French. · I'm learning Georgian. · I'm learning [this
  language]. · I'm learning a few languages.
- L2: I'm also learning Spanish, Swedish, Norwegian, Danish and Dutch. · I made an app for learning
  languages. · Georgian is difficult, but I like it. *(in non-Georgian languages, use "[this
  language] is difficult, but I like it")*
- L3 📜 **"Languages":** I speak Russian, English, Polish and French. Now I'm learning Georgian,
  Spanish, Swedish, Norwegian, Danish and Dutch. I made my own app to study them. Every day I learn a
  few new words.

#### ⭐ My favourites
- L1: It's hard to choose a favourite. · My favourite director is Werner Herzog. · I love David
  Lynch. · My favourite series is Breaking Bad. · My favourite writer was Ray Bradbury. · I love
  Tolkien. · My favourite genre is RPG.
- L2: I like Takeshi Kitano, Ingmar Bergman and the Coen brothers. · I like Alejandro Jodorowsky's
  films. · I love German Expressionism and the French New Wave. · I also love Better Call Saul. · To
  relax, I watch space opera. · I like The Witcher and A Song of Ice and Fire. · I like urban
  fantasy, like The Dresden Files. · I'm reading books by every Nobel Prize winner. · Right now I'm
  reading "Blindness" by José Saramago. · My favourite games are The Witcher, Cyberpunk 2077,
  BioShock and Dishonored.
- L3 📜 **"Films":** I'm a big cinephile. I watch everything, from B-movies and horror to art-house
  cinema. My first favourite was Takeshi Kitano. Then it was Werner Herzog, and he's still one of my
  favourites. I also love Ingmar Bergman, David Lynch and the Coen brothers. I like going to film
  festivals to watch strange, rare films.
- L3 📜 **"Books":** I grew up on science fiction, and Ray Bradbury was my childhood favourite. I
  thought I didn't like fantasy, except for Tolkien. Now I love fantasy and I write it myself. At the
  moment, I'm reading books by all the Nobel Prize winners. I recently read Annie Ernaux, Han Kang and
  Kazuo Ishiguro. Next is László Krasznahorkai.
- L3 📜 **"Games":** I make puzzle games, but I mostly play RPGs. My favourites are The Witcher,
  Cyberpunk 2077, BioShock and Dishonored.

### 2.5 Words (About me → Words, grouped into the same sub-decks)
- **Who I am:** roots, family, father's side, mother's side, born, married, wife, school sweetheart,
  to move (to another country), Russia, Poland, Latvia, Georgia
- **Work:** game designer, writer, voice actor, game, puzzle, puzzle game, adventure, games industry,
  player, specialty, experience, project, client
- **Escape rooms:** escape room, quest / city quest, live-action game, room, lock, key, code, clue,
  hint, evidence, investigation, detective, killer, document, folder, photograph, castle, spaceship,
  treasure, bomb, monster hunter, werewolf, ghost, journal / diary, mystery, to solve, to find, to get
  out, one hour, timer
- **Writing and design:** story, narrative, narrative design, worldbuilding, world, map, history,
  religion, character, monster, dialogue, script, quest, concept, gameplay, game system, battle system,
  level, video game, mobile game, VR, AR, browser game, RPG, MMORPG, genre
- **Voice acting:** voice, voiceover, recording, microphone, studio, role, character, to voice,
  to record, on camera, actor, demon, wizard, elf, professor, cop, hacker
- **D&D:** role-playing game, tabletop game, board game, game master, player, dice, hero, quest,
  dungeon, dragon, adventure, channel, video, sketch, comedy, subscriber, Kickstarter
- **Interests:** cinephile, film, director, art-house, B-movie, horror, film festival, series,
  science fiction, fantasy, space opera, book, writer / author, novel, Nobel Prize, ukulele, song,
  pronunciation, to juggle / juggling
- **Languages:** language, native speaker, to speak, to learn, accent, translation, word, app

---

## 3. Other languages
After Georgian is checked, **every other learning language** gets the **same** About me cards
(same concept ids, levels, sub-decks and stories), translated naturally, following §2.3 and that
language's file. English gets the About me cards **in English** (useful for practising), with
Russian translations.

---

## 4. Sessions
1. **Session 1:** 🔍 Search (Part 1), in shared code, tested in Georgian and one other language.
   Add it to the new-language checklist.
   **Done (Dec 2026):** see `00-APP-PLAN.md` §18; tested in Georgian and French, checklist step 10.
   Session 2: add the 📜 story cards' sentences to the search index (`src/search.ts`, `fieldsOf`).
2. **Session 2:** the About me structure (category, levels and chips, 📜 story card type) +
   **Georgian** words (§2.5) + the Who I am, Work and Escape rooms phrases and stories
   **Done (Dec 2026):** see `00-APP-PLAN.md` §19 and `01-georgian.md` "🙋 About me"; checklist step 11.
   The About me category is in the Georgian config for now; each new language adds it to its own config.
3. **Session 3:** **Georgian**: the remaining phrases and stories (Writing, Voice, D&D, Interests,
   Languages, Favourites) + audio. The owner checks it on his phone.
   **Done (Dec 2026):** see `01-georgian.md` "🙋 About me". Georgian About me is complete.
4. **Session 4+:** the other languages, **2–3 languages per session** (the content is identical, so
   it's mostly translation and audio). Track progress in `docs/fill-progress.md`.

At the end of each session: update the docs, show a short summary, tell the owner how to check it on his phone, commit, push and stop.
