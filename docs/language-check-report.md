# Accuracy check: every language except Georgian

The check itself changed no card, language doc or audio file. The confirmed mistakes were fixed afterwards, on 24 December 2026, in all 12 languages: see the "Fixed on" note under each heading. ✅ = fixed, ⏸ = left as it is. Georgian has its own report, `docs/georgian-check-report.md`.

**What was checked:** a random sample picked by a script: up to 40 words, 20 verbs (with every row of their Forms tables), 30 phrases and 20 reading cards per language. For Armenian also all letter cards; for English 60 words and 30 phrases. "About me" was left out.

- **CONFIRMED**: a source supports the finding, and it is named.
- **UNSURE**: no source settles it. Ask a native speaker.

## Summary

| Language | Cards checked | Cards with confirmed mistakes | Cards I'm unsure about | Full check recommended? |
|---|---|---|---|---|
| Polish | 110 | 8 | 1 | Only part |
| French | 110 | 10 | 0 | Only part |
| Spanish | 90 | 11 | 2 | Only part |
| English | 90 | 2 | 2 | No |
| German | 85 | 1 | 0 | Only part |
| Dutch | 84 | 4 | 2 | Only part |
| Portuguese | 83 | 6 | 1 | No |
| Swedish | 83 | 5 | 0 | No |
| Norwegian (Bokmål) | 86 | 6 | 1 | Only part |
| Danish | 89 | 22 | 2 | Only part |
| Turkish | 84 | 14 | 3 | Only part |
| Armenian | 119 | 25 | 0 | Only part |
| **Total** | **1113** | **114** | **14** | |

A card with both kinds of finding is counted once, under confirmed.

## Polish

> **Fixed on 24 December 2026:** all 8 confirmed mistakes, the 3 found outside the sample, and both repeated mistakes on every card that has them: 23 cards. The small prepositions od, przed, bez and nad now stay voiced before a voiced sound (11 cards), and the missing stress marks are added (5 cards). The rules behind them are corrected in docs/02-polish.md. No sound file had to be made again.
> **Still open:** the spelling "лэ" or "ле" for Polish "le" (17 cards, UNSURE) waits for a native speaker. The two stresses of "chciałabym" are left as they were.
> The text below shows the cards as they were before the fixes.

Checked: 40 words, 20 verbs, 30 phrases, 20 reading. All 360 verb forms in the 20 tables match Wiktionary. Of the 123 words and reading examples compared, 112 had a dictionary pronunciation and 110 agreed; the other two were the stress of "chciałabym" and a difference in notation only. A script also compared 3164 IPA readings in the whole language with the spelling rules, and the stress in all three readings.

**Full check: only part.** Meanings, genders, verb forms and IPA are very reliable, and a script has already compared the readings of the whole language with the spelling rules. Fix the listed cards and the repeated preposition mistake; beyond that, only the free-text notes would be worth reading in full.

### Confirmed mistakes

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| Przed jedzeniem czy po jedzeniu? (`przed-jedzeniem-czy-po-jedzeniu`, soundRu (also ipa, soundEn and breakdown)) ✅ | пшэт е-дзэ́-ньем | пшэд е-дзэ́-ньем (IPA /pʂɛd jɛˈd͡zɛɲɛm/, soundEn "pshed yeh-DZEH-nyem") | The small prepositions w, z, bez, przez, nad, pod, od, przed keep their voiced last sound before a vowel, a voiced consonant, or m, n, l, r, j, ł. So it is "pshed", not "pshet". | [Wikipedia, Polish phonology ("always voiced before sonorants"); Wiktionary gives the same for "przed laty": /pʂɛd‿ˈla.tɨ/](https://en.wikipedia.org/wiki/Polish_phonology) |
| Nie ma gazu (`nie-ma-gazu`, context (reading of 992)) ✅ | дже́-вьен-чьсэт дже-вьен-дждже́-сьонт два | дже́-вьенчь-сэт дже-вьень-дже́-сьонт два | The reading is garbled: "чьсэт" and "дждже" cannot be read out. The number cards 900 and 90 already have the correct spelling. | The app's own spelling rules, docs/02-polish.md section 1 |
| biegam (`v-run`, ru) ✅ | Я бегаю, бегу | Я бегаю | "Biegam" is only "бегаю" (regularly, or around). "Бегу" is "biegnę", from the other verb "biec". The card's own note says this too. | [Wiktionary, biegać (the "indeterminate" verb; its partner for one direction is biec)](https://en.wiktionary.org/wiki/biegać) |
| gotuję (`v-cook`, context) ✅ | Значит именно «варить» | Значит и «готовить (еду)», и «варить, кипятить» | The first meaning of "gotować" is to cook food in general; boiling is the second. The note also contradicts the card's own translation "готовлю, варю". | [Wiktionary, gotować](https://en.wiktionary.org/wiki/gotować) |
| czekolada (`cz`, examples[1].soundRu) ✅ | че-ко-ла́-да | чэ-ко-ла́-да | In this app "че" stands for the soft Polish "cie", and hard "cz" + e is written "чэ". The mistake is on the very card that teaches the hard sound. | The app's own spelling rules, docs/02-polish.md section 1 |
| pieniądze (`dz`, examples[2].soundRu) ✅ | пье-нён-дзэ | пье-нё́н-дзэ | The stress mark is missing. The app marks the stress in every word of two or more syllables, and marks this same word correctly in the phrase "Chcę wypłacić pieniądze". | The app's own spelling rules, docs/02-polish.md section 1 |
| w trzcinie (`tw-chrzaszcz`, examples[3].ipa and examples[4].ipa) ✅ | ftʂt͡ɕiɲɛ | ˈftʂt͡ɕiɲɛ | The stress sign is missing in the IPA, both in the single word and in the full tongue twister. The Russian reading has it. | [Wiktionary, trzcinie: /ˈtʂt͡ɕi.ɲɛ/](https://en.wiktionary.org/wiki/trzcinie) |
| Jak rozpętałem drugą wojnę światową (`tw-brzeczyszczykiewicz`, doubt) ✅ | вой-нэ | во́й-нэ | The stress mark is missing in the film title in the note. | The app's own spelling rules, docs/02-polish.md section 1 |

### Unsure: ask a native speaker

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| źle (`z-acute`, examples[0].soundRu) ⏸ | зьлэ | зьле | Most cards write Polish "le" as "ле", but some write "лэ". The app's rules call Polish l "light, closer to ль", which suggests "ле". A native speaker should choose one spelling. | The app's own spelling rules, docs/02-polish.md section 1 |

### Repeated mistakes (script count over the whole language)

| Problem | Cards | Which |
|---|---|---|
| The prepositions od, przed, bez, nad are read with a voiceless ending (от, пшэт, бэс, нат) before a voiced sound. They should be од, пшэд, бэз, над. Only the card "bez glutenu" has it right. Some hits are in the notes, others in the main reading. ✅ | 11 of all 1438 cards; 12 of them have such a preposition written as a separate word before a voiced sound | `przed-jedzeniem-czy-po-jedzeniu`, `jestesmy-otwarci-od-dziewiatej-do-osiemnastej`, `bez-miesa-prosze`, `mieszkam-tu-od-roku`, `od-razu`, `czy-jest-cos-przeciwbolowego`, `przed`, `recepta`, `bez`, `bez-cukru`, `morze` |
| No stress mark in the Russian reading of a word or abbreviation with two or more syllables (pieniądze, wojnę, and the abbreviations ON, PLN, WC). ✅ | 5 of all 1438 cards (main readings, examples and notes) | `dz`, `tw-brzeczyszczykiewicz`, `benzyna`, `zloty`, `toaleta` |
| UNSURE: Polish "le" is written "лэ" instead of the usual "ле". The word "ile" has both spellings on different cards. ⏸ | 17 of all 1438 cards; about 140 cards write "ле" | `ile-to-kosztuje`, `zle-sie-czuje`, `ile-to-trwa`, `ile-kosztuje-bilet`, `poprosze-dwa-bilety`, `ile-masz-lat`, `z-acute`, `fioletowy`, `z-powrotem`, `ziemniaki`, `maslo`, `olej`, `kotlet-schabowy`, `ile`, `to`, `ale`, `bilet` |

### Confirmed mistakes noticed outside the sample

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| od razu (`od-razu`, ipa (also soundEn, soundRu)) ✅ | /ɔt ˈrazu/ | /ɔd ˈrazu/ (од ра́-зу, ohd RAH-zoo) | Same problem as in "przed jedzeniem": the preposition stays voiced before r. | [Wiktionary, od razu: /ɔd‿ˈra.zu/](https://en.wiktionary.org/wiki/od_razu) |
| weekend (`dzien-wolny`, context) ✅ | вэ-э́-кэнт | у̯и́-кэнт | Poles say "weekend" as in English, with a w sound. The app's own card "weekend" has the correct reading. | [Wiktionary, weekend: /ˈwi.kɛnt/](https://en.wiktionary.org/wiki/weekend) |
| Skąd jesteś? (`skad-pan-jest`, context) ✅ | е́с-тэщь | е́с-тэсь | The final "ś" is written "сь" everywhere else in the app, not "щь". | The app's own spelling rules, docs/02-polish.md section 1 |

### Doubts on the cards that a source now settles

- `chcialbym`: The standard stress of "chciałabym" is on the first syllable: хча́-у̯а-бым, /ˈxt͡ɕawabɨm/. The word card shows the everyday stress хча-у̯а́-бым, while the phrase cards (for example "Chciałabym otworzyć konto") already use the standard one, so the app now teaches both. (Wiktionary, chciałabym: https://en.wiktionary.org/wiki/chciałabym)
- `siedemset`: The stress on the first syllable is right for 700, and also for 400, 800 and 900. (Wiktionary, siedemset, czterysta, osiemset, dziewięćset: https://en.wiktionary.org/wiki/siedemset)
- `szescdziesiat`: The voiced reading шэзь-дже́-сьонт is right. (Wiktionary, sześćdziesiąt /ʂɛʑˈd͡ʑɛ.ɕɔnt/: https://en.wiktionary.org/wiki/sześćdziesiąt)
- `tw-brzeczyszczykiewicz`: The name and the village really are from this film. It was made in 1969 and first shown on 2 April 1970. The scene is a Gestapo interrogation. (Polish Wikipedia, Jak rozpętałem drugą wojnę światową: https://pl.wikipedia.org/wiki/Jak_rozpętałem_drugą_wojnę_światową)
- `mam`: The same note is on the verb tables. All 360 forms in the 20 sampled tables match Wiktionary. The first-option stress of the past "we / you" forms (бы́-лись-мы) is given there first; the everyday stress (бы-ли́сь-мы) is listed as acceptable too. (Wiktionary, byliśmy and the verb entries: https://en.wiktionary.org/wiki/byliśmy)

### Could not verify

- The recordings were not listened to; only the text was checked.
- The pronunciation of "apostille" is still open. The card says "apostil"; Polish Wikipedia gives the French-style "apostij". No pronunciation dictionary could be opened.
- Whole phrases have no dictionary entry. Their naturalness and politeness were judged from general knowledge; the words, forms and readings were checked.
- Everyday and cultural notes (what people say in queues, pharmacy lists on doors, phone numbers read in threes, 992 as the gas emergency number) were not checked against a source.
- The PWN dictionary site refused the script, so Wiktionary was the main source.
- "Wypadek" says that Russian "выпадать" has nothing to do with it. That is right about the meaning, but the Polish word does come from the matching verb "wypaść". Not counted as a mistake.

## French

> **Fixed on 24 December 2026:** all 10 confirmed mistakes, the 5 found outside the sample, and both repeated mistakes on every card that has them: 15 cards. One more card had the same mistake as `prochaine-station`: `au-prochain-arret-sil-vous-plait` (IPA, both sound-alikes and the breakdown). "Nous commençons" has new audio in both voices. The rules behind the mistakes are corrected in docs/03-french.md.
> **Rechecked:** "ennemi" is not an exception. It follows the "not nasal" rule. The real exception is the prefix en- / em- (emmener, ennui), and the card now says so.
> **Still open:** the reading of "IBAN" (UNSURE) waits for a native speaker.
> The text below shows the cards as they were before the fixes.

Checked: 40 words, 20 verbs, 30 phrases, 20 reading. All 360 rows of the 20 Forms tables were compared with Wiktionary by script: 359 match and 1 is wrong. 107 words and reading examples had a dictionary entry with IPA, and all of them matched. So did the gender of the 24 nouns that had an entry. In all 1423 French cards the IPA was also compared with both sound-alikes by script.

**Full check: only part.** The main fields are very reliable: words, translations, genders, IPA and verb forms had almost no mistakes. 8 of the 10 cards with mistakes have them in the explanation notes, so a full check of the notes and reading rules is enough.

### Confirmed mistakes

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| je commence (`v-begin`, Forms table, present, "we") ✅ | nous commencons | nous commençons | The letter ç is missing. Without it the word would be read with a «k» sound. The note on the same card spells it correctly. The audio was made from the wrong spelling, so it should be made again. | [Wiktionary: commençons](https://en.wiktionary.org/wiki/commen%C3%A7ons) |
| je reviens (`v-return`, context) ✅ | жё рё-вьэⁿ тут-суи́т | жё рё-вьэⁿ тут-сюи́т | The word «suite» has the same sound as in «nuit», which the app always writes «юи». The card `tout-de-suite` has it right. | [Wiktionnaire: tout de suite](https://fr.wiktionary.org/wiki/tout_de_suite) |
| On est le combien aujourd'hui ? (`on-est-le-combien`, soundRu, also in the breakdown and the context) ✅ | о-нэ | оⁿ-нэ | The word «on» stays nasal before a vowel. The small ⁿ is missing. The card's own IPA and English reading have the nasal sound. | [BDL (Québec language office), sound changes in liaison](https://vitrinelinguistique.oqlf.gouv.qc.ca/23545/la-prononciation/liaisons/changements-phoniques-dans-les-liaisons) |
| Je voudrais faire un virement (`je-voudrais-faire-un-virement`, context) ✅ | эⁿ вир-маⁿ-тэⁿс-таⁿ-та-нэ́ | эⁿ вир-маⁿ эⁿс-таⁿ-та-нэ́ | French makes no linking sound between a singular noun and the adjective after it. The app's own card `liaison-when` says the same. The card `virement` has it right. | [BDL (Québec language office), forbidden liaisons](https://vitrinelinguistique.oqlf.gouv.qc.ca/index.php?id=23552) |
| Il y a de l'eau qui coule du plafond (`il-y-a-de-leau-qui-coule-du-plafond`, context) ✅ | лё коⁿс-та-та-мья́бль | лё коⁿс-та а-мья́бль | French makes no linking sound between a singular noun and the adjective after it. The app's own card `liaison-when` says the same. The card `accident` has it right. | [BDL (Québec language office), forbidden liaisons](https://vitrinelinguistique.oqlf.gouv.qc.ca/index.php?id=23552) |
| Où est-ce que je paie les factures ? (`ou-est-ce-que-je-paie-les-factures`, context) ✅ | лё прэ-лэв-маⁿ-то-то-ма-ти́к | лё прэ-лэв-маⁿ о-то-ма-ти́к | French makes no linking sound between a singular noun and the adjective after it. The app's own card `liaison-when` says the same.  | [BDL (Québec language office), forbidden liaisons](https://vitrinelinguistique.oqlf.gouv.qc.ca/index.php?id=23552) |
| le rendez-vous (`rendez-vous`, context) ✅ | В разговоре — {{un rdv\| | В сообщениях и записках пишут {{un rdv\| | «rdv» is a written abbreviation, used in texts and notes. In conversation people say the full word «rendez-vous». | [Wiktionnaire: rdv](https://fr.wiktionary.org/wiki/rdv) |
| bon / bonne (`not-nasal`, exceptions) ✅ | В начале слова {{emm-\|аⁿм}} и {{enn-\|аⁿн}} остаются носовыми | В начале слова {{emm-\|аⁿм}} и {{enn-\|аⁿн}} часто остаются носовыми (но {{ennemi\|эн-ми́\|враг}} — без носового звука) | The rule is stated without exceptions, but the common word «ennemi» (enemy) starts with a plain «эн». Rechecked: «ennemi» /ɛn.mi/ simply follows the main rule (a vowel before nn / mm is not nasal), so it is not an exception. The words that break the rule begin with the prefix en- / em-, which stays nasal: emmener /ɑ̃.mə.ne/, emménager /ɑ̃.me.na.ʒe/, emmêler /ɑ̃.me.le/, ennui /ɑ̃.nɥi/, ennoblir /ɑ̃.nɔ.bliʁ/, enneigé /ɑ̃.nɛ.ʒe/ (all from Wiktionnaire). The card now names the prefix as the exception, and «ennemi» as an example of the rule. | [Wiktionnaire: ennemi](https://fr.wiktionary.org/wiki/ennemi) |
| -s / -x (`plural-silent`, rule) ✅ | Множественное число слышно только в артикле | Обычно множественное число слышно только в артикле | The card's own example does not fit. In «le cheval» / «les chevaux» the noun itself changes its sound («шё-ва́ль» / «шё-во́»). The English line on the card says the same thing and needs the same fix. | [Wiktionary: cheval](https://en.wiktionary.org/wiki/cheval) |
| p'tit (`dropped-e`, rule) ✅ | {{t'es\|тэ\|ты}} | {{t'es\|тэ\|ты (есть)}} | «t'es» is short for «tu es» (you are), not just «ты». The full form right before it is translated correctly as «ты есть». | [Wiktionary: t'es](https://en.wiktionary.org/wiki/t%27es) |

### Unsure: ask a native speaker

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| Je voudrais faire un virement (`je-voudrais-faire-un-virement`, context) ⏸ | {{l'IBAN\|ли-ба́ⁿ\| | {{l'IBAN\|ли-ба́н\| | Wiktionnaire gives only a plain «н» at the end. A nasal ending may also be in use. A native speaker should decide. | [Wiktionnaire: IBAN](https://fr.wiktionary.org/wiki/IBAN) |

### Repeated mistakes (script count over the whole language)

| Problem | Cards | Which |
|---|---|---|
| A linking «т» is written between a singular noun and the next adjective, where French has none ✅ | 5 of 1423 cards | `je-voudrais-faire-un-virement`, `il-y-a-de-leau-qui-coule-du-plafond`, `ou-est-ce-que-je-paie-les-factures`, `il-y-a-eu-un-accident`, `pret-loan` |
| The nasal sign ⁿ is missing in the Russian reading of «on» before a vowel ✅ | 3 of 1423 cards | `on-est-le-combien`, `rule-dates`, `on-we` |

### Confirmed mistakes noticed outside the sample

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| Il y a eu un accident (`il-y-a-eu-un-accident`, context) ✅ | лё коⁿс-та-та-мья́бль | лё коⁿс-та а-мья́бль | French makes no linking sound between a singular noun and the adjective after it. The app's own card `liaison-when` says the same.  | [BDL (Québec language office), forbidden liaisons](https://vitrinelinguistique.oqlf.gouv.qc.ca/index.php?id=23552) |
| le prêt (`pret-loan`, context) ✅ | эⁿ прэ-ти-мо-би-льэ́ | эⁿ прэ и-мо-би-льэ́ | French makes no linking sound between a singular noun and the adjective after it. The app's own card `liaison-when` says the same.  | [BDL (Québec language office), forbidden liaisons](https://vitrinelinguistique.oqlf.gouv.qc.ca/index.php?id=23552) |
| Dates: le + number + month (`rule-dates`, rule) ✅ | о-нэ лё коⁿ-бьэ́ⁿ | оⁿ-нэ лё коⁿ-бьэ́ⁿ | «on» stays nasal before a vowel. The card `date` has it right. | [BDL (Québec language office), sound changes in liaison](https://vitrinelinguistique.oqlf.gouv.qc.ca/23545/la-prononciation/liaisons/changements-phoniques-dans-les-liaisons) |
| on (`on-we`, context) ✅ | о-ни-ва́ | оⁿ-ни-ва́ | «on» stays nasal before a vowel. The card `verbs-how-vous` has it right. | [BDL (Québec language office), sound changes in liaison](https://vitrinelinguistique.oqlf.gouv.qc.ca/23545/la-prononciation/liaisons/changements-phoniques-dans-les-liaisons) |
| prochaine station (`prochaine-station`, context) ✅ | про-шэⁿ-на-рэ́ | про-шэ-на-рэ́ | Adjectives in -ain lose the nasal sound when they link to the next noun: «prochain arrêt» sounds like «prochaine arrêt». | [BDL (Québec language office), sound changes in liaison](https://vitrinelinguistique.oqlf.gouv.qc.ca/23545/la-prononciation/liaisons/changements-phoniques-dans-les-liaisons) |

### Doubts on the cards that a source now settles

- `v-wash`: This same doubt is on all 57 verb cards. The spelling of all their forms was compared with Wiktionary by script. The only wrong form is «nous commencons» on `v-begin`. (Wiktionary verb tables, via kaikki.org)

### Could not verify

- Most phrases have no dictionary entry of their own. I checked them word by word and by my own knowledge, not against a source for the whole phrase.
- The readings of the verb forms (IPA and both sound-alikes) were compared with each other and read through. They were not compared with a dictionary form by form.
- Some everyday-life notes were not looked up: few stray dogs in France, not refilling a glass that still has wine, ibuprofen sold only in pharmacies, fire brigade number 18, doctor bookings on Doctolib.
- The note that Comté is the most popular cheese in France depends on the measure. It does well in opinion polls, but Emmental leads in sales. I did not count it as a mistake.
- IPA for «un» is written two ways: [œ̃] on 19 cards and [ɛ̃] on others. Both are correct French, so this is not counted as a mistake.
- I did not listen to any audio.

## Spanish

> **Fixed on 24 December 2026:** all 11 confirmed mistakes, the 3 found outside the sample, and all 3 repeated mistakes on every card that has them: 14 cards. The rules behind them are corrected in docs/05-spanish.md. No sound file had to be made again.
> **Still open:** the UNSURE cards `celeste`, `dos-boletos` and `pull` (hale) wait for a native speaker. The partly settled doubt on `sandia` was left as it was.
> The text below shows the cards as they were before the fixes.

Checked: 40 words, 30 phrases, 20 reading. A script compared 674 word pronunciations with Wiktionary: 622 matched, 27 had no entry to compare, and 25 differed; 24 of those were accepted spelling or regional differences and 1 was a real mistake. Another script went through 1,262 main readings of the whole language: the stress in the IPA, English and Russian versions agreed wherever they could be compared.

**Full check: only part.** Spelling, stress and basic translations were clean. The mistakes are in the notes, the reading rules and the regional details, so a check of the remaining notes, the 10 unchecked reading cards and the regional variants is enough.

### Confirmed mistakes

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| paradero (`bus-stop`, gender) ✅ | "gender": "f" | add "gender": "m" to the Andean variant | Paradero is masculine: el paradero. The Andean variant has no gender of its own, so it takes the card's "f". The Chilean variant on the same card already says "m". | [Diccionario de americanismos (ASALE), "paradero" (m.; Mx, Co, Ec, Pe, Bo, Ch)](https://www.asale.org/damer/paradero) |
| primero (`primero`, context) ✅ | {{el primer piso\|эль при-мэ́р пи́-со\|первый этаж}} | Say that in Spain, Mexico, Argentina and Uruguay el primer piso is the floor above the ground floor (Russian второй этаж), and the ground floor is la planta baja; in Chile, Colombia, Ecuador and Peru it is the ground floor (первый этаж). Or use another example. | In many countries a Russian speaker would go to the wrong floor. The translation "первый этаж" is right only in some of the six variants. | [Wikipedia, "Storey" (section Latin America)](https://en.wikipedia.org/wiki/Storey) |
| caja (`caja`, context) ✅ | {{el cajero\|эль ка-хэ́-ро\|банкомат}} (в Испании {{el cajero automático\|эль ка-хэ́-ро ау-то-ма́-ти-ко\|банкомат}}) | {{el cajero automático\|…\|банкомат}}, коротко {{el cajero\|…\|банкомат}} (everywhere, no "in Spain") | The card presents a Spain / Latin America difference that does not exist. The dictionaries give cajero automático and its short form cajero with no country label. | [Diccionario de la lengua española (RAE), "cajero", senses 1.b; Diccionario de americanismos also uses "cajero automático" as the general word](https://dle.rae.es/cajero) |
| ¿Qué onda? (`que-onda`, onlyIn) ✅ | ["mx"] | ["mx", "rio", "cl"] (also Bolivia) | The card is marked as existing only in Mexico and Central America, so it stays hidden for the other variants. The dictionary also lists it for Argentina, for Chile (young people), for Uruguay (little used) and for Bolivia. | [Diccionario de americanismos (ASALE), "onda", ¿qué onda?](https://www.asale.org/damer/onda) |
| ¿Cuántos años tienes? (`cuantos-anos-tienes`, variants.rio) ✅ | ¿Cuántos años tienes? | The Rioplatense variant needs its own text, ¿Cuántos años tenés?, with its own reading (тэ-нэ́с) | For Argentina and Uruguay the card shows the tú form as the main phrase, and the normal form with vos is only in a note. The cards bien-gracias and como-te-llamas already show the vos form as the main text. | [Wikipedia, "Rioplatense Spanish" (voseo is the standard form there); Wiktionary, "tenés"](https://en.wikipedia.org/wiki/Rioplatense_Spanish) |
| ¿ ? · ¡ ! (`question-marks`, rule) ✅ | Интонация вопроса — повышение голоса в конце. | В вопросах «да/нет» голос в конце повышается ({{¿Está lejos?\|…}}), а в вопросах с вопросительным словом (qué, dónde, cómo…) обычно понижается. | The voice rises at the end only in yes/no questions. Questions that begin with a question word normally end low in most varieties, and all four question examples on this card are of that kind. | [Libro de estilo de la lengua española (RAE), "La entonación"](https://www.rae.es/libro-estilo-lengua-espa%C3%B1ola/la-entonaci%C3%B3n) |
| el sheísmo (`yeismo-sheismo`, rule) ✅ | {{el sheísmo\|эль сэ-и́с-мо\|шеи́смо}} | {{el sheísmo\|эль шэ-и́с-мо\|шеи́смо}} | The word is said with "sh", which is the very sound it names. The reading on the card has a plain "s". | [Wiktionary, "sheísmo" /ʃeˈis.mo/](https://kaikki.org/dictionary/Spanish/meaning/s/sh/she%C3%ADsmo.jsonl) |
| 🇪🇸 ☀️ (`andalusia-canarias`, rule) ✅ | в большей части Андалусии и на Канарах {{z\|с}} читают как «с» | на Канарах и в части Андалусии (Севилья, Кордова) …; в других частях Андалусии — ceceo (всё как «θ») или различают, как в Мадриде | Reading z as "s" is the habit of only part of Andalusia. Other large areas use ceceo (most of Cádiz, Málaga and Seville provinces) or keep the two sounds apart (most of Almería and Jaén, eastern Granada). | [Wikipedia, "Andalusian Spanish" (after Penny 2000)](https://en.wikipedia.org/wiki/Andalusian_Spanish) |
| verdad (`caribbean-l-r`, examples[4].variants.car.ipa) ✅ | /belˈða/ | /belˈda/ | After l, Spanish d is a hard d, not the soft ð. The app's own rule in docs/05-spanish.md says the same ("d stays after l"). | [Wikipedia, "Spanish phonology" (consonants); docs/05-spanish.md, section 4](https://en.wikipedia.org/wiki/Spanish_phonology) |
| s → h (`aspirated-s`, rule) ✅ | В Аргентине так бывает в быстрой речи перед согласной. | В Аргентине и Уругвае перед согласной так говорят обычно, не только в быстрой речи. | In Argentina and Uruguay a soft "h" before a consonant is the normal pronunciation, not something that only happens in fast speech. | [Wikipedia, "Rioplatense Spanish" (phonology: "Weakening the final /s/ before consonants through aspiration is the norm")](https://en.wikipedia.org/wiki/Rioplatense_Spanish) |
| ¿Cachai? (`chile-speed`, examples[2].text and rule) ✅ | ¿Cachai? | ¿Cachái? | The stress is on the last syllable and the word ends in a vowel, so it needs an accent mark, like estái on the same card. Many Chileans leave the mark out in messages, but the dictionary calls that a misspelling. | [Wiktionary, "cachai" (misspelling of cachái) and "cachái"](https://kaikki.org/dictionary/Spanish/meaning/c/ca/cach%C3%A1i.jsonl) |

### Unsure: ask a native speaker

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| celeste / azul claro (`celeste`, context and variants.and) ⏸ | В других странах чаще {{azul claro\|а-су́ль кла́-ро\|светло-синий}} | Possibly celeste for Peru, Ecuador and Bolivia too | Celeste is probably also the everyday word in Peru, Ecuador and Bolivia, which belong to the Andean variant. The dictionaries give no country labels for this meaning, so a speaker from there should confirm. | [Checked without result: Diccionario de americanismos and DLE, "celeste"](https://www.asale.org/damer/celeste) |
| Dos boletos, por favor (`dos-boletos`, variants.car and variants.and) ⏸ | Dos boletos, por favor | Possibly tiquetes or pasajes for Colombia, and another word for Cuba and Puerto Rico | For a travel ticket the dictionary lists boleto in Venezuela, Ecuador, Peru and Bolivia, but not in Colombia, Cuba, Puerto Rico or the Dominican Republic. A speaker should say which word is usual there. | [Diccionario de americanismos (ASALE), "boleto" (Ho, ES, Ve, Ec, Pe, Bo, Ch, Ar, Ur)](https://www.asale.org/damer/boleto) |

### Repeated mistakes (script count over the whole language)

| Problem | Cards | Which |
|---|---|---|
| A floor number is translated literally, although in Spain, Mexico, Argentina and Uruguay floors are counted from above the ground floor ✅ | 2 of all 419 Spanish cards, searched for piso and planta | `primero`, `decimo` |
| Says that most of Andalusia pronounces z as "s" ✅ | 2 of all 419 Spanish cards, searched for Andalusia | `andalusia-canarias`, `distincion-seseo` |
| The Chilean word cachái is written without its accent mark ✅ | 2 of all 419 Spanish cards, searched for cachai | `chile-speed`, `entiendo` |

### Confirmed mistakes noticed outside the sample

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| ¿cachai? (`entiendo`, context) ✅ | {{¿cachai?\|ка́-чай\|понимаешь?}} | {{¿cachái?\|ка-ча́й\|понимаешь?}} | The stress is on the wrong syllable. The card chile-speed has it right (ка-ча́й). The accent mark is missing too. | [Wiktionary, "cachái" /kaˈt͡ʃai/](https://kaikki.org/dictionary/Spanish/meaning/c/ca/cach%C3%A1i.jsonl) |
| z · ce · ci (`distincion-seseo`, soundEn and rule) ✅ | в большей части Андалусии все три звучат как «с» | в части Андалусии | Same mistake as on andalusia-canarias: only part of Andalusia says "s" here. The English line "most of Andalusia" has the same problem. | [Wikipedia, "Andalusian Spanish" (after Penny 2000)](https://en.wikipedia.org/wiki/Andalusian_Spanish) |
| décimo (`decimo`, context) ✅ | {{el piso once\|эль пи́-со о́н-сэ\|одиннадцатый этаж}} | Add that in Spain, Mexico and Argentina floors are counted from above the ground floor, so piso once is the Russian двенадцатый этаж | Same problem as on primero: the translation is right only in some of the six variants. | [Wikipedia, "Storey" (section Latin America)](https://en.wikipedia.org/wiki/Storey) |

### Unsure, outside the sample

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| hale (`pull`, context) ⏸ | {{hale\|а́-ле\|тяните}} | One reading everywhere on the card: ха́-ле or а́-ле | The card contradicts itself. The note gives а́-ле (silent h), while the Caribbean and Colombian variants give ха́-ле. The RAE dictionary of doubts confirms that h is breathed in some areas, but not which reading is usual in each country. | [Diccionario panhispánico de dudas (RAE), "halar"](https://www.rae.es/dpd/halar) |

### Doubts on the cards that a source now settles

- `sandia`: Partly settled: melón de agua is a real Cuban word for watermelon (labelled Cuba and Andalusia). How common it is there compared with sandía is still open. (Wiktionary, "melón de agua", https://kaikki.org/dictionary/Spanish/meaning/m/me/mel%C3%B3n%20de%20agua.jsonl)

### Could not verify

- How the melody differs between variants (Mexico and Chile rising at the end, Spain flatter) was not checked against a source. Only the Italian-like melody of Argentina and Uruguay was found in one.
- Whether every sound is right in each region was compared with general descriptions, not with recordings. The audio files were not listened to.
- Some usage notes had no source: which countries prefer con permiso or socorro, how relaxed people are about being late, and the exact hours for buenos días.
- Not counted as a mistake, but a trap: the English reading of seis is written "says", which an English speaker reads as "sez". It is on 3 cards (seis, seiscientos, nos-vemos-a-las-seis).

## English

> **Fixed on 24 December 2026:** the 2 confirmed mistakes, the 1 found outside the sample, and the repeated mistake on every card shown to have it: 6 cards. Besides `chagrin` and `halcyon`, three notes with "usually" claimed too much about one set phrase, by the same Google Books test: `sidle` ("sidle up to" is about a quarter of uses), `barking-up-the-wrong-tree` ("you're barking…" is under a fifth) and `move-the-needle` (the negative is about a tenth). A rule about such notes is added in docs/04-english.md. No sound file had to be made again.
> **Still open:** `mellifluous` and `crestfallen` (UNSURE) wait for a native speaker.
> The text below shows the cards as they were before the fixes.

Checked: 60 words, 30 phrases. 60 of 60 words had a dictionary entry, and the IPA of 71 of the 90 cards was compared with Wiktionary by script, with every difference then read by hand. All 29 origin notes in the sample were read and compared with a source where one was available. The whole English section has 319 cards, so this sample covers 28% of it.

**Full check: no.** Only 2 of 90 cards have a confirmed mistake, and both are small overstatements in a note or definition. No wrong meaning, wrong IPA, wrong region label or false word origin was found.

### Confirmed mistakes

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| chagrin (`chagrin`, notes) ✅ | Almost always 'to someone's chagrin'. | Often used in the pattern 'to someone's chagrin'. | The pattern is common, but not 'almost always'. In Google Books (2000 to 2019) only about a third of all uses of 'chagrin' are 'to my / his / the … chagrin'. The rest are uses such as 'with chagrin' or 'his chagrin at…'. | [Google Books Ngram Viewer (English, 2000-2019)](https://books.google.com/ngrams/graph?content=chagrin%2Cto+*+chagrin&year_start=2000&year_end=2019&corpus=en-2019&smoothing=0) |
| fuller (`fuller`, definition) ✅ | makes it lighter without weakening it | makes it lighter with little loss of strength | Small overstatement. Taking metal out does weaken the blade a little. The point of the groove is that the blade keeps most of its stiffness and strength for much less weight. | [Wikipedia, 'Blade' ('This loss of material necessarily weakens the blade'); Wikipedia, 'Fuller (weapon)' says the same ('much of the strength remains')](https://en.wikipedia.org/wiki/Blade) |

### Unsure: ask a native speaker

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| mellifluous (`mellifluous`, ru) ⏸ | медоточивый, сладкозвучный | сладкозвучный, ласкающий слух (perhaps without медоточивый) | The English word is praise for a voice. In Russian dictionaries 'медоточивый' is dated and usually means 'flattering, sugary'. But English-Russian dictionaries do give it as a translation, so a native speaker should decide. | [Ожегов and Малый академический словарь on gufo.me ('Льстивый, сладкоречивый'); against: wooordhunt.ru, which lists медоточивый](https://gufo.me/dict/ozhegov/медоточивый) |
| crestfallen (`crestfallen`, origin) ⏸ | Like a bird whose crest has dropped. | Perhaps from a cock (or a horse) with a drooping crest. | The card gives one explanation as fact, but sources disagree. Wiktionary says the picture is a beaten horse hanging its head. Vocabulary.com says experts can't agree between cocks and horses. | [Wiktionary; Vocabulary.com](https://en.wiktionary.org/wiki/crestfallen) |

### Repeated mistakes (script count over the whole language)

| Problem | Cards | Which |
|---|---|---|
| The note says a word is 'almost always' used in one set phrase, but book data shows many other uses ✅ | 2 of 319 cards (the whole English section, searched for 'almost always') | `chagrin`, `halcyon` |

### Confirmed mistakes noticed outside the sample

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| halcyon (`halcyon`, notes) ✅ | Almost always in 'halcyon days'. | Most often in 'halcyon days'. | The same overstatement as on the chagrin card. In Google Books (2000 to 2019) 'halcyon days' is only about half of the uses of lower-case 'halcyon'. | [Google Books Ngram Viewer (English, 2000-2019)](https://books.google.com/ngrams/graph?content=halcyon%2Chalcyon+days&year_start=2000&year_end=2019&corpus=en-2019&smoothing=0) |

### Could not verify

- Etymonline and Merriam-Webster block automated access, so their pages were not opened. Origins were checked mainly against Wiktionary, with Wikipedia and Phrase Finder for a few.
- 2 of 60 words and 17 of 30 phrases have no pronunciation in Wiktionary under the card's exact text, so their IPA was checked by judgement (from the separate words).
- Whole-phrase stress marks in the phrases (which word is stressed most) were checked by judgement only, apart from two phrases that have a Wiktionary transcription.
- The Russian translations were checked by judgement, not word by word against a bilingual dictionary, except 'mellifluous'.
- The South African note that plain 'now' means 'soon' was not settled. The order of 'now now' (sooner) and 'just now' (later) is supported by Wikipedia.
- The note that 'I'll bear it in mind' often means 'no' was not checked against a source.
- Practical statements in the examples and notes (for example how often a horse is reshod) were not looked up.

## German

> **Fixed on 24 December 2026:** the 1 confirmed mistake and the 2 found outside the sample: 3 cards. The whole German section was searched for the same three mistakes, and no other card has them. The tip for ei / ie and a rule for Austrian and Swiss words are added in docs/06-german.md. No sound file had to be made again.
> **Still open:** "Servus" on the card `hallo` (UNSURE) waits for a native speaker. The recording of "das Billett" was not listened to: the Swiss voice may still stress the second part.
> The text below shows the cards as they were before the fixes.

Checked: 40 words, 30 phrases, 15 reading. All 18 nouns in the sample match Wiktionary for gender, and all 10 plurals shown are right. Of 181 different word pronunciations compared by script, 171 matched Wiktionary directly, 8 differed only in notation or in an accepted stress variant, and 2 had no entry. A second script compared the pronunciation signs with the Russian reading in 379 places across the whole language and found no real mismatch.

**Full check: only part.** The sample is very clean: 1 mistake in 85 cards, and it is an incomplete tip, not a wrong word. But 2 of the 8 Austrian and Swiss notes in the whole language are wrong and 1 more is doubtful, so those notes and the 11 unsampled number rules are worth a short check.

### Confirmed mistakes

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| ei · ie (`ei-ie`, rule) ✅ | Читайте по второй букве | Читайте вторую букву по-английски (i = «ай», e = «ии») | The trick only works with the ENGLISH names of the letters: i is called “eye”, e is called “ee”. The card leaves that out. Read the Russian or German way, the second letter gives the opposite, wrong result: «и» for ei and «э» for ie. The sounds and the examples on the card are right. | [elon.io German grammar, Diphthongs (“Pronounce the digraph like the English name of its second letter”)](https://elon.io/grammar/german/pronunciation/diphthongs) |

### Confirmed mistakes noticed outside the sample

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| der Feber (`februar`, alsoSaid note) ✅ | В Австрии, в разговоре. | В Австрии, особенно в официальных текстах. | The note says the word is conversational. Duden labels it “Austrian, especially official language”, and German Wiktionary calls it formal. | [Duden, Feber (also German Wiktionary, Feber)](https://www.duden.de/rechtschreibung/Feber) |
| das Billett (`fahrkarte`, alsoSaid ipa (also soundEn, soundRu)) ✅ | /das bɪl.ˈjɛt/ | /das ˈbi.lɛt/ (soundEn BI-let, soundRu би́-лэт) | The word is marked as Swiss, but this is the pronunciation used in Germany. Duden says the Swiss mostly say it with the stress on the first syllable and without a “y” sound. | [Duden, Billett (“schweizerisch meist: [ˈbilɛt]”)](https://www.duden.de/rechtschreibung/Billett) |

### Unsure, outside the sample

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| Servus (`hallo`, alsoSaid ipa (also soundEn, soundRu)) ⏸ | /ˈzɛʁ.vʊs/ | possibly /ˈsɛɐ̯.vʊs/, with «с» at the start | The word is marked as Austrian. Wiktionary gives the “z” sound as the standard form, but says Austria and Bavaria usually start it with “s”. Both exist, so a native speaker should decide which one to teach. | [Wiktionary, servus](https://en.wiktionary.org/wiki/servus) |

### Could not verify

- Not looked up in a source, only judged by reading: practical and cultural remarks (tips of about 10 %, tap water in cafés, the red “A” on pharmacies, emergency numbers 110 and 112).
- The note that “das Frühjahr” is a little more official than “der Frühling”: Duden lists the two as synonyms and gives no such label, but nothing contradicts the note either.
- The note that “Kein Ding” is mostly said by young people was not checked against a source.
- Whole phrases have no dictionary entry: their translations and sentence stress were judged by reading. Two of their words (komme, heiße) had no dictionary pronunciation to compare with.
- The 11 number rule cards are a separate card type and were not part of the sample. The audio was not listened to.
- Only one Austrian or Swiss note was in the sample (Jänner, correct).

## Dutch

> **Fixed on 24 December 2026:** all confirmed and repeated mistakes, on 13 cards, and the same stress in the number practice. 200 to 600 and 800 now have one main stress, on the first part. The cards for 700 and 900 (`n700`, `n900`) had a full stress mark on both parts, so they were brought in line: зээ́-вэн-хон-дэрт, нээ́-хэн-хон-дэрт. The same stress is fixed in 354 and 1200 on the card `rule-one-word`. The whole Dutch section was searched for the wrong ie tip and for voiced sounds at the end of a word, and no other card has them. "bloemetje" is replaced by "kommetje", with a new recording in both Dutch voices. The rules are corrected in `docs/07-dutch.md`.
> **Still open:** the UNSURE items (Schiphol, tienduizend and the other thousands, hallo, tweeëntwintig and the other numbers like 21) need a native speaker. "twaalfhonderd" in the note of `rule-one-word` is also unchanged, because Dutch Wiktionary gives both stresses for it. So is 1989 on the card `rule-years`, which has a full stress mark on both parts of "negentienhonderd" (not in this report).
> The text below shows the cards as they were before the fixes.

Checked: 40 words, 30 phrases, 14 reading. 38 of the 40 sampled words had their own Wiktionary entry and 34 had a pronunciation there to compare. The same goes for 63 of the 67 example words on the reading cards. As an extra, a script compared the stress of 253 word readings across all of Dutch: 242 agreed, and the 11 that did not are 6 hundreds, 3 compound numbers, hallo and Schiphol.

**Full check: only part.** The words and phrases are in good shape: 1 confirmed mistake in 70 cards. Check the stress of all number cards, and have a second look at the reading cards, where 3 of 14 have a small confirmed mistake (all 14 were checked).

### Confirmed mistakes

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| achthonderd (`n800`, ipa) ✅ | /ɑxtˈɦɔn.dərt/ | /ˈɑxtˌɦɔn.dərt/ (and soundEn AKHT-hon-duhrt, soundRu а́хт-хон-дэрт) | The card stresses "honderd". Both Wiktionaries put the main stress on the first part, "acht". A script measured five human recordings on Wikimedia Commons (200, 300, 500, 800, 900): they also have their highest pitch on the first part. The app's own 700 and 900 cards do stress the first part, so the hundreds also disagree with each other. | [English and Dutch Wiktionary (both give /ˈɑxtˌɦɔndərt/)](https://en.wiktionary.org/wiki/achthonderd#Dutch) |
| ie (`oe-ie`, rule) ✅ | Читайте по второй букве у {{ie\|и}}, как в немецком. | Delete the sentence, or write: Читайте по первой букве: {{ie\|и}}. | The tip is the wrong way round. Dutch "ie" sounds like its first letter, i («и»). Reading it by the second letter would give «е». The trick only works with the English names of the letters, which the card does not say. | [Wikipedia, Dutch orthography (ie = /i/)](https://en.wikipedia.org/wiki/Dutch_orthography) |
| gezellig (`g-flanders`, examples[1].variants.be.ipa) ✅ | /ɣ̟ə.ˈzɛ.ləɣ̟/ | /ɣ̟ə.ˈzɛ.ləx̟/ | Dutch consonants lose their voice at the end of a word, in Flanders too. The last g is therefore a soft "ch", not a voiced g. The Dutch version on the same card has this right (…ləx), and the g / ch card states the rule. | [Wikipedia, Dutch phonology (final devoicing: all obstruents at the ends of words)](https://en.wikipedia.org/wiki/Dutch_phonology) |
| bloemetje (`diminutives`, examples[3].text) ✅ | bloemetje | kommetje (little bowl, /ˈkɔ.mə.cə/, ко́-мэ-тье), or keep bloemetje and mark it as an exception | This is the card's only example of -etje, but it does not follow the card's rule. The rule gives -etje only after a short vowel and -pje after other words in m, so bloem should give "bloempje". Bloemetje is a correct word, but it is an irregular second form. The card only has a general doubt note about exceptions and does not name this one. | [Taaladvies.net, Bloempje / bloemetje](http://taaladvies.net/taal/advies/vraag/1195/bloem_bloempje_bloemetje/) |

### Unsure: ask a native speaker

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| Schiphol (`sch`, examples[2].ipa) ⏸ | /ˈsxɪp.ɦɔl/ | /ˌsxɪpˈɦɔl/ (soundRu схип-хо́л, also in the rule text) | English and Dutch Wiktionary give only the stress on the second part. But an article in Onze Taal says the stress on the first part is spreading, and Wikipedia lists both. So the card is not clearly wrong; a native speaker should choose. | [Onze Taal 2008 (DBNL), Klemtoon in plaatsnamen; Wiktionary](https://www.dbnl.org/tekst/_taa014200801_01/_taa014200801_01_0006.php) |
| tienduizend (`n10000`, ipa) ⏸ | /tinˈdœy.zənt/ | /ˈtinˌdœy.zənt/ | Dutch Wiktionary stresses "tien". But for tweeduizend it lists both stresses, so the card's version may be acceptable too. | [Dutch Wiktionary](https://nl.wiktionary.org/wiki/tienduizend) |

### Repeated mistakes (script count over the whole language)

| Problem | Cards | Which |
|---|---|---|
| Hundreds stressed on "honderd" instead of on the first part (tweehonderd should be TWEE-honderd). Six number cards have it as their own reading; n100 (context note) and rule-one-word (example "duizend tweehonderd") repeat it for tweehonderd. zevenhonderd and negenhonderd are not affected: they stress the first part. ✅ | 8 of all 278 word, phrase and rule cards; 10 of them give a reading for 200, 300 … 900 on its own | `n200`, `n300`, `n400`, `n500`, `n600`, `n800`, `n100`, `rule-one-word` |

### Confirmed mistakes noticed outside the sample

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| tweehonderd (`n200`, ipa) ✅ | /tʋeːˈɦɔn.dərt/ | /ˈtʋeːˌɦɔn.dərt/ (and soundEn TWAY-hon-duhrt, soundRu твээ́-хон-дэрт) | Same mistake as achthonderd: the main stress belongs on the first part, not on "honderd". | [English and Dutch Wiktionary](https://en.wiktionary.org/wiki/tweehonderd#Dutch) |
| driehonderd (`n300`, ipa) ✅ | /driˈɦɔn.dərt/ | /ˈdriˌɦɔn.dərt/ (and soundEn DREE-hon-duhrt, soundRu дри́-хон-дэрт) | Same mistake as achthonderd: the main stress belongs on the first part, not on "honderd". | [English and Dutch Wiktionary](https://en.wiktionary.org/wiki/driehonderd#Dutch) |
| vierhonderd (`n400`, ipa) ✅ | /virˈɦɔn.dərt/ | /ˈvirˌɦɔn.dərt/ (and soundEn VEER-hon-duhrt, soundRu ви́р-хон-дэрт) | Same mistake as achthonderd: the main stress belongs on the first part, not on "honderd". | [English and Dutch Wiktionary](https://en.wiktionary.org/wiki/vierhonderd#Dutch) |
| vijfhonderd (`n500`, ipa) ✅ | /vɛifˈɦɔn.dərt/ | /ˈvɛifˌɦɔn.dərt/ (and soundEn VEYF-hon-duhrt, soundRu вэ́йф-хон-дэрт) | Same mistake as achthonderd: the main stress belongs on the first part, not on "honderd". | [English and Dutch Wiktionary](https://en.wiktionary.org/wiki/vijfhonderd#Dutch) |
| zeshonderd (`n600`, ipa) ✅ | /zɛsˈɦɔn.dərt/ | /ˈzɛsˌɦɔn.dərt/ (and soundEn ZES-hon-duhrt, soundRu зэ́с-хон-дэрт) | Same mistake as achthonderd: the main stress belongs on the first part, not on "honderd". | [English and Dutch Wiktionary](https://en.wiktionary.org/wiki/zeshonderd#Dutch) |

### Unsure, outside the sample

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| hallo (`hallo`, ipa) ⏸ | /ˈɦɑ.loː/ | /ɦɑˈloː/ (soundEn ha-LOH, soundRu ха-лоо́) | English and Dutch Wiktionary give only the stress on the second syllable. As a greeting it may also be heard with the first syllable stressed, so ask a native speaker. | [English and Dutch Wiktionary](https://en.wiktionary.org/wiki/hallo#Dutch) |
| tweeëntwintig (`rule-units-first`, examples[1].ipa) ⏸ | /tʋeːənˈtʋɪn.təx/ | /ˈtʋeː.ənˌtʋɪn.təx/ | Wiktionary puts the main stress on the first part in 21, 22 and 35. But for 21 the Dutch edition also gives the stress on "twintig", as the card does. | [English and Dutch Wiktionary](https://nl.wiktionary.org/wiki/tweeëntwintig) |

### Could not verify

- The app's audio was not listened to, so it is not known whether the soft g can be heard in the Belgian voices (the card's own open question).
- Whole phrases have no dictionary entry. Only their separate words were checked against Wiktionary; naturalness, word order and sentence stress rest on the checker's own knowledge.
- The Belgian forms gsm, pinnen (not used) and doei (Netherlands) were confirmed in Wiktionary or Wikipedia. The notes that Flemings often say "het ticket", "salut" and "Goed, merci!" were not found in a source that was opened.
- The card on the soft g compares it with Ukrainian г. Sources describe that sound as made in the throat or further forward, depending on the speaker, so the comparison could be neither confirmed nor rejected.
- No grammar or pronouncing dictionary with the stress of compound numbers could be opened (only Wiktionary and its recordings). Stress in thousands and in numbers like 21 stays open.
- Practical and cultural notes (tipping, tap water in cafés, paying by card, punctuality, the drogist) were judged from general knowledge, not looked up.

## Portuguese

> **Fixed on 24 December 2026:** all 6 cards with confirmed mistakes, the 4 found outside the sample, and the missing Portugal reading of "você": 10 cards. A search of the whole language found no other card with these mistakes. The rules behind them are corrected in docs/08-portuguese.md. No sound file had to be made again.
> **Still open:** "Fala inglês?" (how often Brazilians leave out "você"), "homens" (2 cards) and "quatorze" are UNSURE and wait for a native speaker.
> The text below shows the cards as they were before the fixes.

Checked: 40 words, 30 phrases, 13 reading. In the sample, 399 single-word pronunciations (Brazil and Portugal) could be compared with Wiktionary by script: 387 matched, and I looked at the other 12 by hand. In the whole language it was 1,109 of 1,138. Stress, syllables and word-by-word readings agree with each other on every card, by script. Noun genders were compared with Wiktionary too, with no mistakes.

**Full check: no.** The mistakes in the sample are few and small, and most change only one sound or one word of a breakdown. The scripts already went over the readings of all 294 cards, and I read the text and notes of the other cards once (except the plain number cards). Fixing the listed cards should be enough.

### Confirmed mistakes

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| o telemóvel (Portugal) (`celular`, variants.pt.ipa, soundEn, soundRu, and the reading inside the note) ✅ | у ты-лы-мо́-вэл | у тэ-лэ-мо́-вэл (IPA /u tɛ.lɛ.ˈmɔ.vɛɫ/, English "oo teh-leh-MAW-vehl") | In Portugal the first two e's of this word are open and clear, not swallowed. The card treats them like the e's in "telefone", which really are swallowed. The same slip is in the IPA (/u tɨ.lɨ.ˈmɔ.vɛɫ/), the English reading and the note. | [Wiktionary; Portal da Língua Portuguesa, phonetic dictionary (Lisbon standard)](http://www.portaldalinguaportuguesa.org/index.php?action=fonetica&region=lbx&act=details&id=53387) |
| está (`ate-que-horas-esta-aberto`, breakdown (Brazil and Portugal): ru) ✅ | поживаете | «есть» (literally "is"), or «вы (открыты)» | "Está aberto" means "is open". «Поживаете» belongs only to the greeting "Como está?" and makes no sense here. It looks copied from that card. | [Wiktionary (está: a form of estar, "to be")](https://en.wiktionary.org/wiki/está#Portuguese) |
| me (`nao-me-sinto-bem`, breakdown (Brazil and Portugal): en and ru) ✅ | мне | себя (English: myself) | Here "me" is reflexive: "sentir-se" is "to feel (oneself)", in Russian «чувствовать себя». «Мне» is right on "Pode me ajudar?" but not here. | [Wiktionary (me: "reflexive pronoun; myself"; sentir: pronominal)](https://en.wiktionary.org/wiki/me#Portuguese) |
| s · ss · ç · z (`s-c-z`, rule) ✅ | На конце слога {{s\|с}} и {{z\|с}} в Бразилии звучат «с» | На конце слога s и z в Бразилии звучат «с», а перед звонким согласным — «з» (mesmo — «мэ́з-му») | The rule mentions voicing only for Portugal and Rio. In the rest of Brazil the s also becomes voiced before a voiced consonant. The card's own example "mesmo", read «мэ́з-му», contradicts the rule as written. | [Wiktionary (mesmo: Brazil /ˈmez.mu/, Portugal /ˈmeʒ.mu/)](https://en.wiktionary.org/wiki/mesmo#Portuguese) |
| exame (`x`, examples[2].ipa (Brazil)) ✅ | /e.ˈza.mi/ | /e.ˈzɐ.mi/ | A stressed "a" before m or n is the closed, nasal-coloured ɐ in Brazil. The app writes it that way on its other cards (anos, chame, ano, semana). The Russian reading does not change. | [Wiktionary; Portal da Língua Portuguesa (Rio and São Paulo)](http://www.portaldalinguaportuguesa.org/index.php?action=fonetica&region=lbx&act=details&id=13796) |
| exame (`x`, examples[2].variants.pt.ipa (Portugal)) ✅ | /i.ˈza.mɨ/ | /i.ˈzɐ.mɨ/ | The same slip in the Portugal version: standard Lisbon has ɐ. The Russian reading does not change. | [Wiktionary; Portal da Língua Portuguesa (Lisbon standard)](http://www.portaldalinguaportuguesa.org/index.php?action=fonetica&region=lbx&act=details&id=13796) |
| você (`accent-marks`, examples[3].ipa (no Portugal version)) ✅ | /vo.ˈse/ | Portugal: /vɔ.ˈse/ (Brazil stays /vo.ˈse/) | In Portugal the first o is open. The card has no separate Portugal version, so a learner of Portuguese from Portugal sees the Brazilian sound. The Russian reading «во-сэ́» does not change. | [Wiktionary; Portal da Língua Portuguesa (Lisbon standard)](http://www.portaldalinguaportuguesa.org/index.php?action=fonetica&region=lbx&act=details&id=31642) |

### Unsure: ask a native speaker

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| Fala inglês? (`voce-fala-ingles`, alsoSaid[0].note) ⏸ | так спрашивают чаще всего | perhaps: «так тоже спрашивают» | The note says that in Brazil people most often ask without "você". Studies of Brazilian Portuguese describe the opposite trend: the pronoun is dropped less and less. I found no figures for this exact question, so a Brazilian should decide. | No source settles it |

### Repeated mistakes (script count over the whole language)

| Problem | Cards | Which |
|---|---|---|
| The Portugal pronunciation of "você" is missing, so the Brazilian closed o (/vo.ˈse/) is shown for Portugal too. It should be /vɔ.ˈse/. ✅ | 2 of all 294 Portuguese cards | `accent-marks`, `voce` |
| UNSURE: Brazilian "homens" is written with an open ɔ. Most of Brazil has a closed o, but the open one is also listed for São Paulo. Both cards are outside the sample. ⏸ | 2 of all 294 Portuguese cards | `homens`, `rule-gender` |

### Confirmed mistakes noticed outside the sample

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| você (`voce`, ipa (no Portugal version)) ✅ | /vo.ˈse/ | Portugal: /vɔ.ˈse/, English "vaw-SEH" | Same problem as on the accent-marks card: in Portugal the o is open. | [Wiktionary; Portal da Língua Portuguesa (Lisbon standard)](http://www.portaldalinguaportuguesa.org/index.php?action=fonetica&region=lbx&act=details&id=31642) |
| senhoras (Portugal) (`mulheres`, variants.pt.ipa, soundEn) ✅ | /sɨ.ˈɲɔ.ɾɐʃ/ | /sɨ.ˈɲo.ɾɐʃ/, English with "NYOH" | In Portugal "senhora" has a closed o. The open one is heard in Brazil. The Russian reading does not change. | [Wiktionary; Portal da Língua Portuguesa (Lisbon standard)](http://www.portaldalinguaportuguesa.org/index.php?action=fonetica&region=lbx&act=details&id=27915) |
| embaixo (`embaixo`, ipa, soundEn, soundRu (Brazil)) ✅ | /ẽj̃.ˈbaj.ʃu/ | /ẽ.ˈbaj.ʃu/, «эⁿ-ба́й-шу» | The "ei" glide appears only when -em ends a word. Inside a word it is a plain nasal e, as on the app's own card "empurre". Two words "em baixo" (Portugal) are right with the glide. | [Wiktionary](https://en.wiktionary.org/wiki/embaixo#Portuguese) |
| que (`que-dia-e-hoje`, breakdown (Brazil and Portugal): ru) ✅ | какие | какой | "Que dia" is "which day", one day: «какой день». «Какие» fits only "que horas". | [Wiktionary (que: "what", used to ask for a specification; dia: masculine singular)](https://en.wiktionary.org/wiki/que#Portuguese) |

### Unsure, outside the sample

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| homens (`homens`, ipa, soundEn (Brazil)) ⏸ | /ˈɔ.mẽj̃s/ | perhaps /ˈo.mẽj̃s/, English "OH-mayⁿs" | Most of Brazil says a closed, nasal o. But Wiktionary also lists the card's open ɔ for São Paulo, so it may be acceptable. A Brazilian should decide which one to teach. | [Wiktionary; Portal da Língua Portuguesa (homem: Rio and São Paulo)](http://www.portaldalinguaportuguesa.org/index.php?action=fonetica&region=lbx&act=details&id=16515) |
| quatorze (`n14`, ipa, soundEn, soundRu (Brazil)) ⏸ | /ka.ˈtoh.zi/ | perhaps /kwa.ˈtoh.zi/, «куа-то́х-зи» | Dictionaries give "kwa" for the spelling quatorze and "ka" for catorze. Whether Brazilians also say "ka" when they write quatorze is for a native speaker to decide. | [Wiktionary and Portal da Língua Portuguesa give "kwa"](http://www.portaldalinguaportuguesa.org/index.php?action=fonetica&region=lbx&act=details&id=25348) |

### Could not verify

- Everything here was checked on paper. No recording was listened to.
- Infopédia blocked the script and the Priberam page gave no pronunciation, so Portugal's sounds rest on Wiktionary and, for the disputed words, the phonetic dictionary of the Portal da Língua Portuguesa.
- Sentence-level sound in phrases (how words run together) was not checked. Only the separate words were.
- Three usage notes in the sample rest on general knowledge, not on a page I opened: the 10% service charge in Brazil, what "um cafezinho" is, and leaving out "você" with strangers in Portugal.
- Two points need a native Brazilian: how often people ask "Fala inglês?" without "você", and whether "quatorze" is said with "ka" or "kwa".

## Swedish

> **Fixed on 24 December 2026:** all 5 cards with confirmed mistakes ("retroflex" had two) and the 4 found outside the sample: 9 cards. A search of the whole language found no other card with these mistakes. In "retroflex", "kort" now means only "short", because the recording seems to say it that way (measured by a script, not listened to). The rules behind them are corrected in docs/09-swedish.md. No sound file had to be made again.
> **Still open:** the sound files for "kort" (card), "ett kort" and "Kan jag betala med kort?" need a listen: a measurement suggests both voices say "kort" with the "o" of "short", not the "u" now on the cards. The final d in "varsågod" and the doubts listed under "Could not verify" wait for a native speaker.
> The text below shows the cards as they were before the fixes.

Checked: 40 words, 30 phrases, 13 reading. All 12 nouns with forms in the sample match Wiktionary for gender, and all 10 plurals shown are right. For pronunciation the script went beyond the sample: it paired 331 word readings from the whole language with Folkets lexikon, and 262 of them had a dictionary pronunciation to compare with. A second script compared the signs with the Russian reading in 342 places and found one mismatch (“menyn”).

**Full check: no.** 5 of 83 cards have a confirmed mistake, and all are small: four are about pronunciation, one about a word origin. No spelling, grammar or translation mistakes were found. Most pronunciations in the whole language have already been compared with a dictionary, so fixing the listed cards should be enough.

### Confirmed mistakes

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| Kan jag betala med kort? (`betala-med-kort`, ipa, soundEn, soundRu, breakdown) ✅ | ˈkɔʈ | ˈkʊʈ (Russian reading «кут» instead of «кот», English “koot” instead of “kot”, also in the word-by-word list) | Swedish has two different words spelled “kort”. The adjective “kort” (short) has an “o” sound. The noun “kort” (card) has a short “u” sound. The card gives the sound of “short”. | [Wiktionary (noun /kʊʈː/, adjective /kɔʈː/); Swedish Wiktionary and Folkets lexikon (KTH, Stockholm) say the same](https://en.wiktionary.org/wiki/kort#Swedish) |
| Kan jag få menyn? (`kan-jag-fa-menyn`, ipa, soundEn, soundRu, breakdown) ✅ | mɛˈnʏːn | mɛˈnyːn (Russian reading «мэ-нюю́н» instead of «мэ-ню́н», English “me-NÜÜN” instead of “me-NÜN”) | The vowel is long. The card uses the sign for the short y together with a length mark, so the readings came out short. The app writes long vowels doubled, as in “fyra” («фюю́-ра»). | [Wiktionary, “menyn”; app rule in docs/09-swedish.md §1](https://en.wiktionary.org/wiki/menyn#Swedish) |
| ursäkta (`ursakta`, ipa, soundEn, soundRu, doubt) ✅ | ˈʉːr.ʂɛk.ta | ˈʉː.ʂɛk.ta (Russian reading «юю́-шэк-та», English “OO-shek-ta”) | In standard Swedish r and s melt into one “sh” sound, so no separate r is heard. The card writes both the r and the “sh”. The app's own Reading card says the r is not heard, and “förstår” and “torsdag” are written correctly without it. | [Wiktionary (/ʉːˈʂɛkta/ for Sweden); Folkets lexikon (KTH, Stockholm) also joins r and s](https://en.wiktionary.org/wiki/urs%C3%A4kta#Swedish) |
| kort (example) (`retroflex`, examples) ✅ | "en": "card; short" | Either keep the reading «кот» and give only the meaning “short / короткий”, or read it «кут» (/kʊʈ/) and give only “card / карта” | Swedish has two different words spelled “kort”. The adjective “kort” (short) has an “o” sound. The noun “kort” (card) has a short “u” sound. One reading cannot stand for both meanings. | [Wiktionary (noun /kʊʈː/, adjective /kɔʈː/); Swedish Wiktionary and Folkets lexikon (KTH, Stockholm) say the same](https://en.wiktionary.org/wiki/kort#Swedish) |
| Lars (example) (`retroflex`, examples, rule) ✅ | /laʂ/ | /lɑːʂ/ (Russian reading «лааш» instead of «лаш») | The a in the name Lars is long. The same card already has the long a in Karl. | [Wikipedia, Swedish pronunciation given for Lars Magnus Ericsson (also Lars Levi Laestadius, Lars Lagerbäck and others)](https://en.wikipedia.org/wiki/Lars_Magnus_Ericsson) |
| kille (exception) (`hard-soft`, rule) ✅ | Есть исключения, особенно в заимствованиях: {{kille\|ки́-лэ\|парень}}. | Есть исключения: {{kille\|ки́-лэ\|парень}}. | The word is a real exception to the rule, but it is not a borrowed word. It comes from a Swedish dialect word for “goat kid, small boy”. The sentence makes it look like a loanword. | [Wiktionary, “kille”, etymology 1](https://en.wiktionary.org/wiki/kille#Swedish) |

### Repeated mistakes (script count over the whole language)

| Problem | Cards | Which |
|---|---|---|
| “kort” (card) is read with the “o” of “kort” (short): «кот» instead of «кут» ✅ | 4 of 273 cards (all Swedish cards except About me) | `betala-med-kort`, `retroflex`, `kort`, `rule-en-ett` |

### Confirmed mistakes noticed outside the sample

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| kort (`kort`, ipa, soundEn, soundRu, forms) ✅ | /kɔʈ/ | /kʊʈ/ («кут», “koot”; forms «эт кут», «ку́-тэт», «кут») | Swedish has two different words spelled “kort”. The adjective “kort” (short) has an “o” sound. The noun “kort” (card) has a short “u” sound. This is the card for “card”, so it needs the “u” sound. | [Wiktionary (noun /kʊʈː/, adjective /kɔʈː/); Swedish Wiktionary and Folkets lexikon (KTH, Stockholm) say the same](https://en.wiktionary.org/wiki/kort#Swedish) |
| ett kort (example) (`rule-en-ett`, examples) ✅ | /ɛt ˈkɔʈ/ | /ɛt ˈkʊʈ/ («эт кут») | Same mistake: here “kort” means “card”. | [Wiktionary (noun /kʊʈː/, adjective /kɔʈː/); Swedish Wiktionary and Folkets lexikon (KTH, Stockholm) say the same](https://en.wiktionary.org/wiki/kort#Swedish) |
| varsågod (`varsagod`, ipa, soundEn, soundRu) ✅ | ˈvɑː.ʂɔ.ɡuː | ˈvɑː.ʂɔˈɡuː (Russian reading «ваа́-шо-гуу́», English “VAA-sho-GOO”) | The last syllable is stressed too. The card stresses only the first one. | [Wiktionary (/ˈvɑːrsɔˈɡuː(d)/); Folkets lexikon (KTH, Stockholm) also marks both stresses](https://en.wiktionary.org/wiki/vars%C3%A5god#Swedish) |
| tjugo (`n20`, context) ✅ | {{tjugo\|щюю́-гю\|двадцать}} звучит и как «щюю-гэ» | {{tjugo\|щюю́-гэ\|двадцать}} («щюю-гэ») | The note gives two different readings of the same everyday form: «гю» and «гэ». The dictionary has the endings -go, -gi and -ge, but no «гю». | [Wiktionary, “tjugo”](https://en.wiktionary.org/wiki/tjugo#Swedish) |

### Doubts on the cards that a source now settles

- `ursakta`: Stress on the first syllable is correct: a Swedish dictionary marks it there. Wiktionary gives stress on the second syllable, so both are recorded. The extra r in the reading is a separate mistake (see above). (Folkets lexikon (KTH, Stockholm), “ursäkta”; Wiktionary)
- `n50`: The short form with «-ти» is a real, listed pronunciation of “femtio”. (What the recorded voice says was not checked.) (Wiktionary /²fɛmtɪ/; Folkets lexikon (KTH, Stockholm) “fem:ti(o)”)
- `n70`: The same for “sjuttio”: the short form with «-ти» is listed. The dictionary also shows it for 30, 40, 60, 80 and 90. (Wiktionary /²ɧɵtɪ/; Folkets lexikon (KTH, Stockholm))
- `pitch-accent`: The tones on the card are right: “anden” (duck) and “tomten” (plot) have the simple tone, “anden” (spirit) and “tomten” (Santa) the double one. (The recording itself was not checked.) (Wiktionary, “anden”, “tomten”)
- `varsagod`: The final d is optional: dictionaries list the word both with and without it. (Wiktionary /-ˈɡuː(d)/; Folkets lexikon (KTH, Stockholm))

### Could not verify

- The audio was not listened to. This includes whether the voice makes the melody difference in “anden” and “tomten”.
- Whole phrases have no dictionary entry. Their translations and sentence stress were judged by reading; the single words in them were compared with dictionaries.
- The note on the sj-sound card that it sounds closer to “f” plus “sh” in Stockholm was not settled (it is already marked as a doubt).
- How best to show the difference between u and y in Russian letters needs a native speaker (already marked as a doubt).
- Practical and cultural remarks were judged by reading, not looked up: free tap water in cafés, paying by card almost everywhere, 112 for emergencies, Midsummer, fredagsmys.
- The pages of the Swedish Academy dictionaries (svenska.se) opened without their content, so they were not used as a source.

## Norwegian (Bokmål)

> **Fixed on 24 December 2026:** the confirmed mistakes on 15 cards: 6 from the sample and 9 found outside it. "ø" now shows its long sound with "sjø". A search of the whole language found no other card with these mistakes ("hvorfor" was already right). The rules behind them are corrected in docs/10-norwegian.md. No sound file had to be made again.
> **Still open:** the stress in the numbers 21-99 (`rule-tens-units`, `rule-years`, `rule-prices` and Number practice) was left as it is on purpose: a native speaker decides. The sentence about the lips on the card "y" (unsure) and the points under "Could not verify" also wait for a native speaker.
> The text below shows the cards as they were before the fixes.

Checked: 40 words, 30 phrases, 16 reading. All 146 different words in the sample that have a pronunciation were compared by script with the NST lexicon (every one had an entry; only måned, øl and smør differ), and most also with NAOB or Wiktionary. For cards outside the sample, the pronunciations were compared the same way, but the other fields were only skimmed.

**Full check: only part.** The words and phrases are good: 1 mistake in 70 cards. The reading rules need corrections (5 of 16 cards, plus 1 unsure). The pronunciation of the whole language has now been compared by script, so fixing the listed cards and adding exceptions to the reading rules should be enough.

### Confirmed mistakes

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| måned (`maned`, ipa) ✅ | /ˈmoː.nət/ | /ˈmoː.nəd/ (soundEn "MOH-ned", soundRu "моо́-нэд"; remove the note "Конечная {{d\|т}} звучит как «т»") | The final d is said as "d" (or dropped), not as "t". The note teaching "d sounds like t" is wrong too. NAOB lists a "t" only in two different shortened forms ("må:ənt", "må:ntə"). | [NAOB (Norwegian Academy dictionary); also Wiktionary and the NST pronunciation lexicon of the National Library](https://naob.no/ordbok/m%C3%A5ned) |
| øl (`o-slash`, examples) ✅ | /øːl/ | /œl/ (soundRu "ёл"). The rule text also has "ёёл". Use another word to show the long ø, for example sjø or kjøre. | The word for "beer" has a short vowel. Wiktionary calls the long one dated. The card uses it as its main example of a long ø. | [NAOB [øl:]; also Wiktionary and the NST lexicon](https://naob.no/ordbok/%C3%B8l_2) |
| smør (`o-slash`, examples) ✅ | /smøːr/ | /smœr/ (soundRu "смёр") | The word for "butter" has a short vowel. Only the verb form "smør!" (spread!) has a long one. | [NAOB [smør:]; also the NST lexicon (noun short, verb long)](https://naob.no/ordbok/sm%C3%B8r) |
| æ (`ae`, rule) ✅ | Так же звучит {{e\|э}} перед {{r\|р}} | Say "often, but not always", and list exceptions: mer, ser, flere and dere have a closed long "e" (/meːr/, /seːr/, /ˈfleːrə/, /ˈdeːrə/). | The rule is given without exceptions, but some of the most common words break it. The app itself writes dere as /ˈdeː.rə/. | [NAOB (mer, flere, dere); Wikipedia, Norwegian phonology, names "ser" as an exception](https://naob.no/ordbok/mer) |
| d (`silent`, rule) ✅ | на конце после гласной | Say "often" and list exceptions where the final d is heard: tilbud, nød, måned. | The final d is silent in god, med and ned, but many words keep it. The app itself teaches tilbud ("ти́л-бююд") and nød ("нёёд") with a spoken d. | [NAOB (nød [nø:d], tilbud); NST lexicon](https://naob.no/ordbok/n%C3%B8d) |
| k + øy (`kj-sound`, rule) ✅ | {{øy\|ёй}} | Remove øy from this list. It can stay on the sj-sound card, where skøyte fits. | In Bokmål, k before øy stays hard: køye (bunk bed) is said with a normal "k". The NST lexicon has no Bokmål word with the soft sound here. The rule for i, y and ei is fine, though keiser (emperor) usually has a hard k. | [NAOB [køi`ə]; also the NST lexicon](https://naob.no/ordbok/k%C3%B8ye_2) |
| meg, deg, seg (`irregular`, rule) ✅ | «май», «дай», «сай» | «мэй», «дэй», «сэй» | The rule gives two different readings for the same words. "мэй, дэй, сэй" is right, as in the rest of the app. "май" is how the month mai sounds. | [NAOB [mæi], [dæi], [sæi]](https://naob.no/ordbok/meg) |

### Unsure: ask a native speaker

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| y (`y`, rule) ⏸ | Губы для {{y\|юю}} сжаты сильнее, чем для {{u\|юю}} | Probably drop this sentence. | Sources do not agree on this. Some describe the lips as pushed forward for y and pressed together for u, which is the opposite of the card. | [Wikipedia, Norwegian phonology (says descriptions differ)](https://en.wikipedia.org/wiki/Norwegian_phonology) |

### Repeated mistakes (script count over the whole language)

| Problem | Cards | Which |
|---|---|---|
| hvor and hvordan written with a long "oo" (вуур, вуу́-дан) instead of a short one. The phrases have it right, so the app contradicts itself. ✅ | 4 of all 283 Norwegian cards | `hvor`, `hvordan`, `hvor-mye`, `hvordan-gar-det` |
| Two-part numbers (21, 35, 49 ...) stressed on the tens instead of the units. Number practice builds 21-99 from the same pieces (data/no/number-parts.json), so all 72 such numbers there also carry a stress mark on the tens. ⏸ | 3 of all 283 Norwegian cards | `rule-tens-units`, `rule-years`, `rule-prices` |

### Confirmed mistakes noticed outside the sample

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| kort (`kort`, ipa) ✅ | /kʊʈ/ | /kɔʈ/ (soundEn "kot", soundRu "кот"; forms "эт кот", "ко́-тэ", "кот") | The word for "card" has an "o" sound, not "oo". The app has it right in the phrase "Kan jeg betale med kort?" and on the reading card about r. | [NAOB [kårt]; also Wiktionary /kɔʈ/ and the NST lexicon](https://naob.no/ordbok/kort_1) |
| når (`nar`, ipa) ✅ | /noːr/ | /nɔr/ (soundEn "nor", soundRu "нор") | The word for "when" has a short vowel. The app has it right in the phrase "Når åpner dere?". | [NAOB [når:]; also Wiktionary /nɔɾ/ and the NST lexicon](https://naob.no/ordbok/n%C3%A5r) |
| hvor (`hvor`, ipa) ✅ | /ʋuːr/ | /ʋʊr/ (soundRu "вур") | The vowel is short. The phrases in the app already have it right. | [NAOB [vor:]; also Wiktionary /ʋʊɾ/ and the NST lexicon](https://naob.no/ordbok/hvor) |
| hvor mye (`hvor-mye`, ipa) ✅ | /ʋuːr ˈmyː.ə/ | /ʋʊr ˈmyː.ə/ (soundRu "вур мюю́-э"; the same in the note: "вур ма́нг-э") | The vowel in hvor is short. | [NAOB [vor:]](https://naob.no/ordbok/hvor) |
| hvordan (`hvordan`, ipa) ✅ | /ˈʋuː.ɖɑn/ | /ˈʋʊ.ɖɑn/ (soundRu "ву́-дан") | The first vowel is short. The phrase "Hvordan kommer jeg til sentrum?" already has it right. | [Wiktionary [ʋʊɖɑn]; also NAOB and the NST lexicon](https://en.wiktionary.org/wiki/hvordan) |
| hvordan går det? (`hvordan-gar-det`, ipa) ✅ | /ˈʋuː.ɖɑn ˈɡoː.ɖe/ | /ˈʋʊ.ɖɑn ˈɡoː.ɖe/ (soundRu "ву́-дан гоо́-дэ"; the same in the note) | The first vowel in hvordan is short. | [Wiktionary [ʋʊɖɑn]; also NAOB and the NST lexicon](https://en.wiktionary.org/wiki/hvordan) |
| fortsatt (`fortsatt`, ipa) ✅ | /ˈfʊʈ.sɑt/ | /ˈfɔʈ.ʂɑt/ (soundEn "FOT-shat", soundRu "фо́т-шат") | The first vowel is "o", not "oo". In Eastern speech the s after rt also becomes "sh". | [NAOB [få´rtsat] for the vowel; Wiktionary (Urban East) and the NST lexicon for "sh"](https://naob.no/ordbok/fortsatt) |
| tjueen, trettifem, førtito, nittini (`rule-tens-units`, examples) ⏸ | /ˈçʉː.ə.eːn/ | Stress on the last part: /çʉ.ə.ˈeːn/, /trɛ.tɪ.ˈfɛm/, /fœ.ʈɪ.ˈtuː/, /nɪ.tɪ.ˈniː/ (soundRu "хюю-э-ээ́н", "трэ-ти-фэ́м" and so on) | In numbers like 21 or 35 the main stress is on the units, not on the tens. All four examples and tjuefem in the rule have it on the tens. | [NST pronunciation lexicon (National Library of Norway): all such numbers looked up have the stress at the end](https://www.nb.no/sbfil/leksikalske_databaser/leksikon/no.leksikon.tar.gz) |
| åttisju, tjuefire (`rule-years`, examples) ⏸ | ˈɔ.tɪ.ʂʉː/ | ɔ.tɪ.ˈʂʉː/, and likewise çʉ.ə.ˈfiː.rə for tjuefire | Same problem: the main stress is on the units. | [NST pronunciation lexicon (National Library of Norway)](https://www.nb.no/sbfil/leksikalske_databaser/leksikon/no.leksikon.tar.gz) |
| førtini (`rule-prices`, examples) ⏸ | /ˈfœ.ʈɪ.niː ˈnɪ.tɪ/ | /fœ.ʈɪ.ˈniː ˈnɪ.tɪ/ (soundRu "фё-ти-нии́ ни́-ти") | Same problem: the main stress is on the units. | [NST pronunciation lexicon (National Library of Norway)](https://www.nb.no/sbfil/leksikalske_databaser/leksikon/no.leksikon.tar.gz) |
| i dag (`i-dag`, context) ✅ | Пишут и слитно: {{idag\|и-даа́г\|сегодня}} | Say that only the two-word spelling "i dag" is standard Bokmål. | The official dictionary has only "i dag". It has no entry for "idag", so the note should not offer it as an equal spelling. | [Bokmålsordboka (ordbøkene)](https://ord.uib.no/bm/article/118063.json) |
| fjerde (`fjerde`, context) ✅ | «фьяа́-рэ» | «фяэ́-рэ», as in the card's own reading | The note gives a different vowel ("a") from the card's own reading. The vowel is an open "e". | [NAOB [fjæ:`rə]](https://naob.no/ordbok/fjerde) |

### Doubts on the cards that a source now settles

- `salg`: The final g in salg is spoken: [salg]. The card is right. (NAOB, https://naob.no/ordbok/salg; Wiktionary /sɑlɡ/)
- `irregular`: The standard readings are de /diː/ and dem /dɛm/, as on the card. How often people in Oslo say "dom" was not checked. (NAOB (de), https://naob.no/ordbok/de; Wiktionary (de, dem))
- `kj-sound`: Younger speakers in Oslo, Bergen and Stavanger do merge this sound with "sh", as the note says. (Wikipedia, Norwegian phonology, citing Kristoffersen 2000: https://en.wikipedia.org/wiki/Norwegian_phonology)
- `pitch-accent`: The melodies are marked correctly: bønder has tone 1 and bønner tone 2. Whether the recorded voice makes the difference was not checked. (Wiktionary, https://en.wiktionary.org/wiki/b%C3%B8nder; NST lexicon)

### Could not verify

- The audio was not listened to.
- Phrases: single words were checked against dictionaries. Stress and vowel length in whole sentences, and how natural the 30 phrases sound, were judged without a source.
- The four Nynorsk examples (ikkje, eg, kva, kvar) match the NST lexicon, but were not checked in a Nynorsk dictionary.
- Notes about customs (coffee drinking, free tap water in cafés, how common Nynorsk is in the west) were not checked against a source.
- The kontanter note says cash is not taken everywhere. Since 1 October 2024 staffed shops must accept it, but vending machines and unstaffed shops are exempt (Norges Bank), so the note was not counted as a mistake.
- The stress in numbers like 21 rests on one source, the NST lexicon. NAOB and Wiktionary have no entries for these numbers.

## Danish

> **Fixed on 24 December 2026:** all confirmed and repeated mistakes, on 49 cards and in the number practice ("otte"). Most fixes add or remove the stød sign ˀ. The rules in `docs/11-danish.md` were corrected too. No audio had to be made again, because no Danish text changed.
> **Still open:** the two UNSURE items ("et vand" or "en vand", and how "tager" is read). They need a native speaker. A native speaker should also listen for the stød.
> The text below shows the cards as they were before the fixes.

Checked: 40 words, 30 phrases, 19 reading. All 282 cards were compared by script: 327 different words with a Russian reading. The NST lexicon had 327 of them and Wiktionary had a pronunciation for 246. Every suspicious word was then looked up on udtaleordbog.dk.

**Full check: only part.** 22 of the 89 sampled cards have a confirmed mistake, nearly all in pronunciation, mostly the stød sign. Meanings, spelling and grammar were clean. The script already compared every Danish card, so fixing the listed cards covers most of it. A native speaker should then listen for the stød.

### Confirmed mistakes

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| Jeg kommer fra Rusland. (`fra-rusland`, ipa, soundEn, soundRu, breakdown) ✅ | ˈkʌ.mɐ | ˈkʌmˀ.ɐ (Russian reading «ко́мˀ-а», English “KOMˀ-a”) | “kommer” has a stød (the catch in the throat, ˀ) when it is stressed, and the card shows it as stressed. The sign is missing. | [udtaleordbog.dk (Danish pronunciation dictionary by the phonetician R. Schachtenhaufen); Wiktionary and the NST pronunciation lexicon (National Library of Norway) agree](https://udtaleordbog.dk/search.php?std=IPA&s=kommer) |
| Hvordan kommer jeg til centrum? (`hvordan-kommer-jeg-til-centrum`, ipa, soundEn, soundRu, breakdown) ✅ | ˈkʌ.mɐ | ˈkʌmˀ.ɐ (Russian reading «ко́мˀ-а», English “KOMˀ-a”) | “kommer” has a stød (the catch in the throat, ˀ) when it is stressed, and the card shows it as stressed. The sign is missing. | [udtaleordbog.dk (Danish pronunciation dictionary by the phonetician R. Schachtenhaufen); Wiktionary and the NST pronunciation lexicon (National Library of Norway) agree](https://udtaleordbog.dk/search.php?std=IPA&s=kommer) |
| Jeg kommer for sent. (`jeg-kommer-for-sent`, ipa, soundEn, soundRu, breakdown) ✅ | ˈkʌ.mɐ | ˈkʌmˀ.ɐ (Russian reading «ко́мˀ-а», English “KOMˀ-a”) | “kommer” has a stød (the catch in the throat, ˀ) when it is stressed, and the card shows it as stressed. The sign is missing. | [udtaleordbog.dk (Danish pronunciation dictionary by the phonetician R. Schachtenhaufen); Wiktionary and the NST pronunciation lexicon (National Library of Norway) agree](https://udtaleordbog.dk/search.php?std=IPA&s=kommer) |
| Jeg taler ikke dansk. (`taler-ikke-dansk`, ipa, soundEn, soundRu, breakdown) ✅ | ˈtæː.lɐ | ˈtæːˀ.lɐ (Russian reading «тээ́ˀ-ла», English “TEHˀ-la”) | The verb “taler” (speaks) has a stød. Without it the word is the noun “taler” (speaker). It is the same difference as in “læser”, which the app's own stød card teaches. | [udtaleordbog.dk (Danish pronunciation dictionary by the phonetician R. Schachtenhaufen); Wiktionary agrees (the NST pronunciation lexicon (National Library of Norway) leaves the stød out)](https://udtaleordbog.dk/search.php?std=IPA&s=taler) |
| Jeg taler lidt dansk. (`taler-lidt-dansk`, ipa, soundEn, soundRu, breakdown) ✅ | ˈtæː.lɐ | ˈtæːˀ.lɐ (Russian reading «тээ́ˀ-ла», English “TEHˀ-la”) | The verb “taler” (speaks) has a stød. Without it the word is the noun “taler” (speaker). It is the same difference as in “læser”, which the app's own stød card teaches. | [udtaleordbog.dk (Danish pronunciation dictionary by the phonetician R. Schachtenhaufen); Wiktionary agrees (the NST pronunciation lexicon (National Library of Norway) leaves the stød out)](https://udtaleordbog.dk/search.php?std=IPA&s=taler) |
| Jeg hedder … (`jeg-hedder`, ipa, soundEn, soundRu, breakdown) ✅ | ˈheð.ɐ | ˈheðˀ.ɐ (Russian reading «хэ́ðˀ-а», English “HETHˀ-a”) | “hedder” has a stød on the soft d. The sign is missing. | [udtaleordbog.dk (Danish pronunciation dictionary by the phonetician R. Schachtenhaufen); the NST pronunciation lexicon (National Library of Norway) agrees](https://udtaleordbog.dk/search.php?std=IPA&s=hedder) |
| Hvad hedder du? (`hvad-hedder-du`, ipa, soundEn, soundRu, breakdown) ✅ | ˈheð.ɐ | ˈheðˀ.ɐ (Russian reading «хэ́ðˀ-а», English “HETHˀ-a”) | “hedder” has a stød on the soft d. The sign is missing. | [udtaleordbog.dk (Danish pronunciation dictionary by the phonetician R. Schachtenhaufen); the NST pronunciation lexicon (National Library of Norway) agrees](https://udtaleordbog.dk/search.php?std=IPA&s=hedder) |
| Hvad hedder du? (example) (`swallowed`, examples) ✅ | ˈheð.ɐ | ˈheðˀ.ɐ (Russian reading «хэ́ðˀ-а», English “HETHˀ-a”) | “hedder” has a stød on the soft d. The sign is missing. | [udtaleordbog.dk (Danish pronunciation dictionary by the phonetician R. Schachtenhaufen); the NST pronunciation lexicon (National Library of Norway) agrees](https://udtaleordbog.dk/search.php?std=IPA&s=hedder) |
| En kaffe, tak. (`en-kaffe-tak`, ipa, soundEn, soundRu, breakdown) ✅ | ˈkæ.fə | ˈkɑ.fə (Russian reading «ка́-фэ», English “KA-fe”) | The a in “kaffe” is the open “a” sound (as in «так»), not the “e”-like one. Danish has this open a before f. | [Wiktionary (/ˈkɑfə/); Danish Wiktionary, udtaleordbog.dk and the NST pronunciation lexicon (National Library of Norway) agree](https://en.wiktionary.org/wiki/kaffe#Danish) |
| Jeg vil gerne have en kaffe. (example) (`expect-have`, examples) ✅ | ˈkæ.fə | ˈkɑ.fə (Russian reading «ка́-фэ») | The a in “kaffe” is the open “a” sound (as in «так»), not the “e”-like one. Danish has this open a before f. | [Wiktionary (/ˈkɑfə/); Danish Wiktionary, udtaleordbog.dk and the NST pronunciation lexicon (National Library of Norway) agree](https://en.wiktionary.org/wiki/kaffe#Danish) |
| Kan jeg få menuen? (`kan-jeg-fa-menuen`, ipa, soundEn, soundRu, breakdown) ✅ | meˈnyː.ən | meˈnyːˀ.ən (Russian reading «мэ-нюю́ˀ-эн», English “me-NÜÜˀ-en”) | “menu” gets a stød when -en is added, just like “politi – politiet”, which the app writes correctly. The sign is missing. | [udtaleordbog.dk (Danish pronunciation dictionary by the phonetician R. Schachtenhaufen); the NST pronunciation lexicon (National Library of Norway) agrees (Wiktionary leaves the stød out)](https://udtaleordbog.dk/search.php?std=IPA&s=menuen) |
| Det gør ikke noget. (`det-gor-ikke-noget`, ipa) ✅ | ˈnoː.əð | ˈnɔː.əð | Only the IPA sign is wrong. The word has the open å vowel (ɔ), not the closed o of “krone”. The Russian and English readings can stay. | [Wiktionary (/nɔːəð/); udtaleordbog.dk and the NST pronunciation lexicon (National Library of Norway) agree](https://en.wiktionary.org/wiki/noget#Danish) |
| kasse (`kasse`, ipa, soundEn, soundRu, forms) ✅ | ˈkɑ.sə | ˈkæ.sə (Russian reading «кэ́-сэ», English “KE-se”; forms «эн кэ́-сэ», «кэ́-сэн», «кэ́-са») | The a in “kasse” is the “e”-like one (as in «кэт», cat), not the open “a”. The card has the wrong a. | [Danish Wiktionary (/ˈkæsə/); udtaleordbog.dk and the NST pronunciation lexicon (National Library of Norway) agree](https://da.wiktionary.org/wiki/kasse) |
| maj (`maj`, ipa, soundEn, soundRu) ✅ | mɑj | mɑjˀ (Russian reading «майˀ», English “maiˀ”, plus the stød mark on the card) | “maj” has a stød. The sign is missing. | [Danish Wiktionary (/mai̯ˀ/); udtaleordbog.dk and the NST pronunciation lexicon (National Library of Norway) agree](https://da.wiktionary.org/wiki/maj) |
| første (note with “den 1. maj”) (`forste`, context) ✅ | {{den 1. maj\|дэн фё́а-стэ май\|первое мая}} | {{den 1. maj\|дэн фё́а-стэ майˀ\|первое мая}} | “maj” has a stød. The sign is missing in this example. | [Danish Wiktionary (/mai̯ˀ/); udtaleordbog.dk and the NST pronunciation lexicon (National Library of Norway) agree](https://da.wiktionary.org/wiki/maj) |
| niende (`niende`, ipa, soundEn, soundRu) ✅ | ˈniː.ə.nə | ˈniːˀ.ə.nə (Russian reading «нии́ˀ-э-нэ», English “NEEˀ-e-ne”) | “niende” keeps the stød of “ni”. The sign is missing. | [Danish Wiktionary (/ˈniˀənə/); udtaleordbog.dk and the NST pronunciation lexicon (National Library of Norway) agree](https://da.wiktionary.org/wiki/niende) |
| sporet (definite form) (`spor`, forms) ✅ | споо́-аð | споо́ˀ-аð | “sporet” (the track) keeps the stød of “spor”. Without it, it is a form of the verb “spore”. | [udtaleordbog.dk (Danish pronunciation dictionary by the phonetician R. Schachtenhaufen); the NST pronunciation lexicon (National Library of Norway) agrees](https://udtaleordbog.dk/search.php?std=IPA&s=sporet) |
| tilbud (`tilbud`, ipa, soundEn, soundRu, forms) ✅ | ˈtel.buðˀ | ˈtel.buð (Russian reading «тэ́л-буð», English “TEL-booth”, without the stød mark) | “tilbud” has no stød in its basic form. | [udtaleordbog.dk (Danish pronunciation dictionary by the phonetician R. Schachtenhaufen); Wiktionary (/telbuð/) and the NST pronunciation lexicon (National Library of Norway) agree](https://udtaleordbog.dk/search.php?std=IPA&s=tilbud) |
| tilbuddet (definite form) (`tilbud`, forms) ✅ | тэ́л-буð-эð | тэ́л-буðˀ-эð | The stød appears only when -et is added: “tilbuddet”. The card has it the wrong way round. | [udtaleordbog.dk (Danish pronunciation dictionary by the phonetician R. Schachtenhaufen); the NST pronunciation lexicon (National Library of Norway) agrees](https://udtaleordbog.dk/search.php?std=IPA&s=tilbuddet) |
| mor (example and rule) (`r`, examples, rule) ✅ | /moɐ̯ˀ/ | /moɐ̯/ (Russian reading «моа», also in the rule text) | “mor” (mother) has no stød. | [Wiktionary (/moːɐ̯/); Danish Wiktionary, udtaleordbog.dk and the NST pronunciation lexicon (National Library of Norway) agree](https://en.wiktionary.org/wiki/mor#Danish) |
| far (example) (`r`, examples) ✅ | /fɑːˀ/ | /fɑː/ (Russian reading «фаа») | “far” (father) has no stød. With a stød it is a form of the verb “fare” (to rush). | [Wiktionary (/fɑː/); Danish Wiktionary, udtaleordbog.dk and the NST pronunciation lexicon (National Library of Norway) agree](https://en.wiktionary.org/wiki/far#Danish) |
| far (example) (`a`, examples) ✅ | /fɑːˀ/ | /fɑː/ (Russian reading «фаа») | “far” (father) has no stød. With a stød it is a form of the verb “fare” (to rush). | [Wiktionary (/fɑː/); Danish Wiktionary, udtaleordbog.dk and the NST pronunciation lexicon (National Library of Norway) agree](https://en.wiktionary.org/wiki/far#Danish) |
| stød (the word itself) (`stod`, rule) ✅ | {{stød\|стёðˀ\|толчок}} | {{stød\|стёð\|толчок}} | The noun “stød” itself has no stød. With one it is the command “push!”. Wikipedia lists exactly this pair. | [Wikipedia, “Stød” (table of word pairs); Wiktionary and udtaleordbog.dk agree](https://en.wikipedia.org/wiki/St%C3%B8d) |
| stød (where it can stand) (`stod`, rule) ✅ | на гласной или на {{l\|л}}, {{m\|м}}, {{n\|н}} | also on ng, on the soft d, and on the “й / у / а” sounds that g, v and r turn into: engelsk, rød, bog, bord | The list is too short. The app itself writes a stød on these sounds, for example «рёðˀ», «боуˀ», «боаˀ». | [Wikipedia, “Stød” (section Stød-basis and alternations)](https://en.wikipedia.org/wiki/St%C3%B8d) |
| rødgrød med fløde (`soft-d`, rule) ✅ | в ней пять таких звуков | в ней четыре таких звука | There are four soft d sounds: rø-d, grø-d, me-d, flø-d-e. The card's own reading shows four ð too. | [Wiktionary, “rødgrød med fløde” (/røːð.ɡrøːð mɛ fløːðə/; it gives “med” in its short form without d)](https://en.wiktionary.org/wiki/r%C3%B8dgr%C3%B8d_med_fl%C3%B8de) |

### Unsure: ask a native speaker

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| et vand (`vand`, forms) ⏸ | a (bottle of) water | Probably “en vand” for a bottle or glass of (mineral) water; “et vand” / “vandet” for water in general | For a bottled drink, Wiktionary gives the other gender: “en vand”. Danish Wiktionary allows both genders for “bottles or glasses”. A native speaker should decide. | [Wiktionary (vand, common gender: soft drink); Danish Wiktionary (vand, meaning 4)](https://en.wiktionary.org/wiki/vand#Danish) |
| tager (`expect-tage`, rule, examples) ⏸ | ˈtæːˀ.ɐ | Probably /tɑːˀ/ (Russian reading «тааˀ», one syllable, rhymes with «хааˀ») | The dictionaries we could open give the everyday form as one syllable with an open a. The card's two-syllable form with a stød was not in any of them, but Den Danske Ordbog could not be opened. | [udtaleordbog.dk (Danish pronunciation dictionary by the phonetician R. Schachtenhaufen); Wiktionary and the NST pronunciation lexicon (National Library of Norway) also give the short form](https://udtaleordbog.dk/search.php?std=IPA&s=tager) |

### Repeated mistakes (script count over the whole language)

| Problem | Cards | Which |
|---|---|---|
| Stød sign ˀ missing on a word that has a stød (kommer, taler, hedder, menuen, maj, juni, juli, nej, fredag, niende, tiende, syvende, selv, over and others) ✅ | 30 of 282 cards (all Danish cards except About me) | `fra-rusland`, `hvordan-kommer-jeg-til-centrum`, `jeg-kommer-for-sent`, `hvor-kommer-du-fra`, `taler-ikke-dansk`, `taler-lidt-dansk`, `taler-du-engelsk`, `taler-du-russisk`, `jeg-hedder`, `hvad-hedder-du`, `swallowed`, `kan-jeg-fa-menuen`, `maj`, `forste`, `niende`, `tiende`, `syvende`, `spor`, `tilbud`, `stoppested`, `juli`, `juni`, `rule-dates`, `nej`, `nej-tak`, `fredag`, `langsommere-tak`, `selv-tak`, `vaersgo`, `rule-over-i` |
| “kommer” written without its stød ✅ | 4 of 282 cards (all Danish cards except About me) | `fra-rusland`, `hvordan-kommer-jeg-til-centrum`, `jeg-kommer-for-sent`, `hvor-kommer-du-fra` |
| “taler” (speaks) written without its stød, so it reads as “speaker” ✅ | 4 of 282 cards (all Danish cards except About me) | `taler-ikke-dansk`, `taler-lidt-dansk`, `taler-du-engelsk`, `taler-du-russisk` |
| “hedder” written without its stød ✅ | 3 of 282 cards (all Danish cards except About me) | `jeg-hedder`, `hvad-hedder-du`, `swallowed` |
| Stød sign ˀ added to a word that has none (mor, far, tilbud, farvel, han, and the word “stød” itself) ✅ | 6 of 282 cards (all Danish cards except About me) | `r`, `a`, `stod`, `tilbud`, `farvel`, `han-hun` |
| The wrong a: «э» in “kaffe” instead of «а», or «а» in “kasse”, “station”, “april” instead of «э» ✅ | 5 of 282 cards (all Danish cards except About me) | `en-kaffe-tak`, `expect-have`, `kasse`, `station`, `april` |
| IPA sign o instead of ɔ in “noget” and “otte” (readings are not affected) ✅ | 3 of 282 cards (all Danish cards except About me) | `det-gor-ikke-noget`, `n8`, `n800` |

### Confirmed mistakes noticed outside the sample

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| Hvor kommer du fra? (`hvor-kommer-du-fra`, ipa, soundEn, soundRu, breakdown) ✅ | ˈkʌ.mɐ | ˈkʌmˀ.ɐ («ко́мˀ-а», “KOMˀ-a”) | “kommer” has a stød (the catch in the throat, ˀ) when it is stressed, and the card shows it as stressed. The sign is missing. | [udtaleordbog.dk (Danish pronunciation dictionary by the phonetician R. Schachtenhaufen); Wiktionary and the NST pronunciation lexicon (National Library of Norway) agree](https://udtaleordbog.dk/search.php?std=IPA&s=kommer) |
| Taler du engelsk? (`taler-du-engelsk`, ipa, soundEn, soundRu, breakdown) ✅ | ˈtæː.lɐ | ˈtæːˀ.lɐ (Russian reading «тээ́ˀ-ла», English “TEHˀ-la”) | The verb “taler” (speaks) has a stød. Without it the word is the noun “taler” (speaker). It is the same difference as in “læser”, which the app's own stød card teaches. | [udtaleordbog.dk (Danish pronunciation dictionary by the phonetician R. Schachtenhaufen); Wiktionary agrees (the NST pronunciation lexicon (National Library of Norway) leaves the stød out)](https://udtaleordbog.dk/search.php?std=IPA&s=taler) |
| Taler du russisk? (`taler-du-russisk`, ipa, soundEn, soundRu, breakdown) ✅ | ˈtæː.lɐ | ˈtæːˀ.lɐ (Russian reading «тээ́ˀ-ла», English “TEHˀ-la”) | The verb “taler” (speaks) has a stød. Without it the word is the noun “taler” (speaker). It is the same difference as in “læser”, which the app's own stød card teaches. | [udtaleordbog.dk (Danish pronunciation dictionary by the phonetician R. Schachtenhaufen); Wiktionary agrees (the NST pronunciation lexicon (National Library of Norway) leaves the stød out)](https://udtaleordbog.dk/search.php?std=IPA&s=taler) |
| juli (`juli`, ipa, soundEn, soundRu) ✅ | ˈjuː.li | ˈjuːˀ.li («юу́ˀ-ли») | The word has a stød. The sign is missing. | [Wiktionary; udtaleordbog.dk and the NST pronunciation lexicon (National Library of Norway) agree](https://en.wiktionary.org/wiki/juli#Danish) |
| juni (`juni`, ipa, soundEn, soundRu) ✅ | ˈjuː.ni | ˈjuːˀ.ni («юу́ˀ-ни») | The word has a stød. The sign is missing. | [Wiktionary; udtaleordbog.dk and the NST pronunciation lexicon (National Library of Norway) agree](https://en.wiktionary.org/wiki/juni#Danish) |
| den 5. juni (`rule-dates`, rule) ✅ | дэн фэ́м-тэ юу́-ни | дэн фэ́м-тэ юу́ˀ-ни | “juni” has a stød. The sign is missing. | [Wiktionary; udtaleordbog.dk and the NST pronunciation lexicon (National Library of Norway) agree](https://en.wiktionary.org/wiki/juni#Danish) |
| nej (`nej`, ipa, soundEn, soundRu) ✅ | nɑj | nɑjˀ («найˀ») | The word has a stød. The sign is missing. | [Wiktionary ([najˀ]); udtaleordbog.dk and the NST pronunciation lexicon (National Library of Norway) agree](https://en.wiktionary.org/wiki/nej#Danish) |
| Nej tak. (`nej-tak`, ipa, soundEn, soundRu, breakdown) ✅ | nɑj | nɑjˀ («найˀ») | “nej” keeps its stød in “nej tak”. The sign is missing. | [udtaleordbog.dk (Danish pronunciation dictionary by the phonetician R. Schachtenhaufen)](https://udtaleordbog.dk/search.php?std=IPA&s=nej%20tak) |
| fredag (`fredag`, ipa, soundEn, soundRu) ✅ | ˈfʁɛː.dæ | ˈfʁɛːˀ.dæ («фрээ́ˀ-дэ») | The word has a stød. The sign is missing. | [Wiktionary; udtaleordbog.dk and the NST pronunciation lexicon (National Library of Norway) agree](https://en.wiktionary.org/wiki/fredag#Danish) |
| tiende (`tiende`, ipa, soundEn, soundRu) ✅ | ˈtiː.ə.nə | ˈtiːˀ.ə.nə («тии́ˀ-э-нэ») | “tiende” (10th) keeps the stød of “ti”. The sign is missing. | [Danish Wiktionary (/ˈtiˀənə/); udtaleordbog.dk and the NST pronunciation lexicon (National Library of Norway) agree](https://da.wiktionary.org/wiki/tiende) |
| syvende (`syvende`, ipa, soundEn, soundRu) ✅ | ˈsyː.və.nə | ˈsyːˀ.və.nə («сюю́ˀ-вэ-нэ»), or the more common ˈsywˀ.ə.nə («сю́уˀ-э-нэ») | “syvende” keeps the stød of “syv”. The sign is missing. | [Wiktionary; udtaleordbog.dk and the NST pronunciation lexicon (National Library of Norway) agree](https://en.wiktionary.org/wiki/syvende#Danish) |
| Langsommere, tak. (`langsommere-tak`, ipa, soundEn, soundRu, breakdown, context) ✅ | ˈlɑŋ.sʌ.mɐ.ɐ | ˈlɑŋ.sʌmˀ.ɐ.ɐ («ла́нг-сомˀ-а-а») | The word has a stød. The sign is missing. | [udtaleordbog.dk (Danish pronunciation dictionary by the phonetician R. Schachtenhaufen); the NST pronunciation lexicon (National Library of Norway) agrees](https://udtaleordbog.dk/search.php?std=IPA&s=langsommere) |
| selv tak (`selv-tak`, ipa, soundEn, soundRu) ✅ | ˈsɛl | ˈsɛlˀ («сэлˀ») | “selv” has a stød, also in “selv tak”. The sign is missing. | [udtaleordbog.dk (Danish pronunciation dictionary by the phonetician R. Schachtenhaufen); Wiktionary and the NST pronunciation lexicon (National Library of Norway) agree on “selv”](https://udtaleordbog.dk/search.php?std=IPA&s=selv%20tak) |
| selv tak (note) (`vaersgo`, context) ✅ | {{selv tak\|сэл так\|не за что}} | {{selv tak\|сэлˀ так\|не за что}} | “selv” has a stød. The sign is missing. | [udtaleordbog.dk (Danish pronunciation dictionary by the phonetician R. Schachtenhaufen)](https://udtaleordbog.dk/search.php?std=IPA&s=selv%20tak) |
| værsgo (`vaersgo`, ipa, soundEn, soundRu) ✅ | ˈvɛɐ̯s.ɡo | ˈvɛɐ̯sˈɡoˀ («вэ́ас-го́ˀ») | The last syllable is also stressed and has a stød. | [udtaleordbog.dk (Danish pronunciation dictionary by the phonetician R. Schachtenhaufen); the NST pronunciation lexicon (National Library of Norway) agrees](https://udtaleordbog.dk/search.php?std=IPA&s=v%C3%A6rsgo) |
| stoppestedet (definite form) (`stoppested`, forms) ✅ | сто́-пэ-стэ-ðэð | сто́-пэ-стэðˀ-эð | The stød appears when -et is added. | [udtaleordbog.dk (Danish pronunciation dictionary by the phonetician R. Schachtenhaufen); the NST pronunciation lexicon (National Library of Norway) agrees](https://udtaleordbog.dk/search.php?std=IPA&s=stoppestedet) |
| over (`rule-over-i`, rule, examples) ✅ | ˈɔw.ɐ | ˈɔwˀ.ɐ («о́уˀ-а») | “over” has a stød when it is stressed, as shown here. The sign is missing. | [Danish Wiktionary (/ˈɔu̯ˀɔ/); udtaleordbog.dk and the NST pronunciation lexicon (National Library of Norway) agree](https://da.wiktionary.org/wiki/over) |
| farvel (`farvel`, ipa, soundEn, soundRu) ✅ | fɑˈvɛlˀ | fɑˈvɛl («фа-вэ́л», without the stød mark) | “farvel” has no stød. | [Wiktionary; udtaleordbog.dk and the NST pronunciation lexicon (National Library of Norway) agree](https://en.wiktionary.org/wiki/farvel#Danish) |
| han (`han-hun`, ipa, soundEn, soundRu) ✅ | /hænˀ/ | /hæn/ («хэн», without the stød mark) | “han” (he) has no stød, just like “hun”. | [Wiktionary; udtaleordbog.dk and the NST pronunciation lexicon (National Library of Norway) agree](https://en.wiktionary.org/wiki/han#Danish) |
| station (`station`, ipa, soundEn, soundRu, forms) ✅ | stɑˈʃoːˀn | stæˈʃoːˀn («стэ-шоо́ˀн»; also in the two other forms) | The a is the “e”-like one, not the open “a”. | [udtaleordbog.dk (Danish pronunciation dictionary by the phonetician R. Schachtenhaufen); Wiktionary and the NST pronunciation lexicon (National Library of Norway) agree](https://udtaleordbog.dk/search.php?std=IPA&s=station) |
| april (`april`, ipa, soundEn, soundRu) ✅ | ɑˈpʁiːˀl | æˈpʁiːˀl («э-прии́ˀл») | The a is the “e”-like one, not the open “a”. | [udtaleordbog.dk (Danish pronunciation dictionary by the phonetician R. Schachtenhaufen); Wiktionary and the NST pronunciation lexicon (National Library of Norway) agree](https://udtaleordbog.dk/search.php?std=IPA&s=april) |
| Det smagte godt. (`det-smagte-godt`, ipa, soundEn, soundRu, breakdown) ✅ | ˈsmɑːk.tə | ˈsmɑk.tə («сма́к-тэ») | The a in “smagte” is short. | [Wiktionary; udtaleordbog.dk and the NST pronunciation lexicon (National Library of Norway) agree](https://en.wiktionary.org/wiki/smagte#Danish) |
| tak for sidst (`tak-for-sidst`, ipa, soundEn, soundRu) ✅ | ˈsest | ˈsist («сист») | “sidst” has a clear “ee” sound. The app writes “sidste” correctly («си́-стэ»). | [udtaleordbog.dk (Danish pronunciation dictionary by the phonetician R. Schachtenhaufen); the NST pronunciation lexicon (National Library of Norway) agrees](https://udtaleordbog.dk/search.php?std=IPA&s=sidst) |
| rygning forbudt (`rygning-forbudt`, ipa, soundEn, soundRu, context) ✅ | ˈʁyj.neŋ | ˈʁyː.neŋ («рюю́-нэнг»); the note about g sounding like «й» should go | In “rygning” (smoking) the g is silent and the y is long. There is no «й» sound. | [Wiktionary ([ˈʁyːneŋ]); the NST pronunciation lexicon (National Library of Norway) agrees, and udtaleordbog.dk also has no «й» sound](https://en.wiktionary.org/wiki/rygning#Danish) |
| fjerde (`fjerde`, ipa, soundEn, soundRu, context) ✅ | ˈfjɑː.ɐ | ˈfjɛː.ɐ («фьее́-а») | The vowel is an “e” sound, not an “a”. | [Wiktionary; udtaleordbog.dk and the NST pronunciation lexicon (National Library of Norway) agree](https://en.wiktionary.org/wiki/fjerde#Danish) |
| torsdag (`torsdag`, ipa, soundEn, soundRu) ✅ | ˈtoɐ̯ˀs.dæ | ˈtɔːˀs.dæ («тоо́ˀс-дэ») | The vowel is a long open “o” with no “a” after it. | [Wiktionary ([ˈtˢɒˀsd̥æ]); udtaleordbog.dk and the NST pronunciation lexicon (National Library of Norway) agree](https://en.wiktionary.org/wiki/torsdag#Danish) |
| otte (`n8`, ipa) ✅ | ˈoː.tə | ˈɔː.tə | Only the IPA sign is wrong: “otte” has the open å vowel. The readings can stay. | [Wiktionary (/ˈɔːtə/); udtaleordbog.dk and the NST pronunciation lexicon (National Library of Norway) agree](https://en.wiktionary.org/wiki/otte#Danish) |
| otte hundrede (`n800`, ipa) ✅ | ˈoː.tə | ˈɔː.tə | Only the IPA sign is wrong: “otte” has the open å vowel. The readings can stay. | [Wiktionary (/ˈɔːtə/); udtaleordbog.dk and the NST pronunciation lexicon (National Library of Norway) agree](https://en.wiktionary.org/wiki/otte#Danish) |

### Doubts on the cards that a source now settles

- `stod`: Yes: the verb “læser” (reads) has a stød and the noun “læser” (reader) does not. The card is right about this pair. (Wikipedia “Stød”, Wiktionary, udtaleordbog.dk and the NST lexicon)
- `rule-units-first`: In “enogtyve” and “femogtyve” both parts are stressed, the units and the tens. The stress mark on the tens is not wrong. A mark on the units could be added. (udtaleordbog.dk)

### Could not verify

- Den Danske Ordbog could not be opened: its site blocks automated visits. Danish and English Wiktionary, udtaleordbog.dk and the NST pronunciation lexicon were used instead.
- The audio was not listened to. Some voices may say the stød correctly even where the card leaves it out.
- The natural stress and shortening of whole sentences could not be checked. Dictionaries only cover single words. In fast speech “kommer” and “hedder” can lose their stød.
- “tog” (train) and “vandet” (the water): the sources give forms both with and without a stød, so the cards were left alone.
- Usage notes (politeness, the 112 number, paying by card, tap water) and the word-by-word lists were checked by reading, not against a source for each one.
- Danish has no verb cards with Forms tables, so no verb tables were checked.

## Turkish

> **Fixed on 24 December 2026:** all confirmed and repeated mistakes except the two words named below, on 39 cards. The reading card `stress` now also names the exception -mez / -maz. Long vowels in borrowed words are now shown by writing the vowel twice. The Turkish words on the cards were looked up in the TDK dictionary again (it has no entries for most words with endings), and that found three more long vowels, which are fixed too: "maden" (in the note of `su`), "defa" (in the note of `ilk`) and the last vowel of "veya". In `cumartesi` only the word "cuma" in the note changed, because the dictionaries show a short "a" in cumartesi itself. The rules in `docs/12-turkish.md` were corrected. No audio had to be made again, because no Turkish text changed.
> **Still open:** "hala" (aunt) and "önce": the stress must be checked by a native speaker first, so their cards were not changed. The UNSURE items (hepsi, hissetmiyorum, ne kadar, tekrar) and everything under "Could not verify" (haziran, the numbers 11-19, mayıs, hemen, sıfır, yukarı, aşağı, kredi) are unchanged too.
> The text below shows the cards as they were before the fixes.

Checked: 40 words, 30 phrases, 14 reading. 138 of the 157 different words in the sample (main texts and reading examples) had an entry in Wiktionary or TDK, and 113 had a Wiktionary pronunciation. The rest are mostly inflected forms, which were checked with grammar rules. The stress and length marks in TDK were also looked up for the main words of all 303 cards; other fields outside the sample were only skimmed. Turkish has no verb cards with Forms tables.

**Full check: only part.** Spelling, translations, meanings and suffix explanations had no mistakes in the sample. All the mistakes are in pronunciation: stress, long vowels and soft l. They repeat in a pattern, so correcting the stress rules and the exception list, then rebuilding the readings, should fix them.

### Confirmed mistakes

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| önce (`once`, soundRu (also ipa and soundEn), and the reading inside the note) ⏸ | ён-джэ́ | ё́н-джэ (IPA /ˈøn.d͡ʒe/, English "ÖN-jeh") | The stress is on the first syllable, as in sonra and şimdi. The official Turkish dictionary marks "ö'nce", and a Turkish grammar page lists it with şimdi, yarın and sonra. Wiktionary's entry has no stress mark, so it does not say otherwise. | [TDK dictionary; also Türk Edebiyatı, "Vurgu ve Çeşitleri" (https://www.turkedebiyati.org/?p=13917)](https://sozluk.gov.tr/gts?ara=%C3%B6nce) |
| çarşamba (`carsamba`, soundRu (also ipa and soundEn)) ✅ | чар-ша́м-ба | чар-шам-ба́ (IPA /t͡ʃaɾ.ʃam.ˈba/, English "char-sham-BA") | The day has the stress on the last syllable. The TDK dictionary marks middle stress (çarşa'mba) only for the town called Çarşamba, not for the day. | [Wiktionary /tʃɑɾʃɑmˈbɑ/; TDK has separate entries for the day and the town (https://sozluk.gov.tr/gts?ara=%C3%A7ar%C5%9Famba)](https://en.wiktionary.org/wiki/%C3%A7ar%C5%9Famba) |
| eczane (`eczane`, soundRu (also ipa and soundEn)) ✅ | эдж-за-нэ́ | эдж-заа-нэ́ (IPA /ed͡ʒ.zaː.ˈne/) | The "a" is long. The app writes long vowels with two letters (dağ "даа", hâlâ "хаа́-ляа"), so this one should be long too. The mistake is small: the spelling does not show the length. | [TDK dictionary (ecza:ne); Wiktionary /ed͡ʒ.zaːˈne/](https://sozluk.gov.tr/gts?ara=eczane) |
| nöbetçi eczane (`nobetci-eczane`, soundRu (also ipa and soundEn) and breakdown) ✅ | эдж-за-нэ́ | эдж-заа-нэ́ (IPA /ed͡ʒ.zaː.ˈne/) | The "a" in eczane is long. Same small mistake as on the card "eczane". | [TDK dictionary (ecza:ne); Wiktionary /ed͡ʒ.zaːˈne/](https://sozluk.gov.tr/gts?ara=eczane) |
| … nerede? (`nerede-phrase`, context (reading of eczane)) ✅ | эдж-за-нэ́ | эдж-заа-нэ́ | The "a" in eczane is long. Same small mistake as on the card "eczane". | [TDK dictionary (ecza:ne); Wiktionary /ed͡ʒ.zaːˈne/](https://sozluk.gov.tr/gts?ara=eczane) |
| Beş dakika sonra. (`bes-dakika-sonra`, soundRu (also ipa and soundEn) and breakdown) ✅ | да-ки-ка́ | да-кии-ка́ (IPA /da.kiː.ˈka/) | The "i" in dakika is long. The app writes long vowels with two letters elsewhere. In fast speech the word is shortened. | [TDK dictionary (daki:ka); Wiktionary /da.ciːˈka/](https://sozluk.gov.tr/gts?ara=dakika) |
| Yarın görüşürüz. (`yarin-gorusuruz`, soundRu (also ipa and soundEn) and breakdown) ✅ | гё-рю-шю-рю́з | гё-рю-шю́-рюз (IPA /ɡø.ɾy.ˈʃy.ɾyz/, English "gö-rü-SHÜ-rüz") | The ending for "we" never takes the stress after the -ir/-er form. The stress stays one syllable earlier, as in buLUrum "I find" and geLIrim "I come". | [Wikipedia, Turkish phonology (copular suffixes); Wiktionary, gelirim (verb) /ɟeˈli.ɾim/](https://en.wikipedia.org/wiki/Turkish_phonology) |
| Şehir merkezine nasıl gidebilirim? (`sehir-merkezine-nasil-gidebilirim`, soundRu (also ipa and soundEn) and breakdown) ✅ | ги-дэ-би-ли-ри́м | ги-дэ-би-ли́-рим (IPA /ɡi.de.bi.ˈli.ɾim/, English "gee-deh-bee-LEE-reem") | The ending for "I" never takes the stress after the -ir/-er form. The stress stays one syllable earlier, as in buLUrum "I find" and geLIrim "I come". | [Wikipedia, Turkish phonology (copular suffixes); Wiktionary, gelirim (verb) /ɟeˈli.ɾim/](https://en.wikipedia.org/wiki/Turkish_phonology) |
| Kayboldum. (`kayboldum`, soundRu (also ipa and soundEn)) ✅ | кай-бол-ду́м | ка́й-бол-дум (IPA /ˈkaj.bol.dum/, English "KAY-bol-doom") | Kaybolmak is a compound verb (kayıp + olmak). The stress stays on its first part. | [TDK dictionary (ka'ybolmak); Wiktionary /ˈkaj.boɫ.mak/](https://sozluk.gov.tr/gts?ara=kaybolmak) |
| Kayboldum. (`kayboldum`, breakdown (kaybol-)) ✅ | кай-бо́л | ка́й-бол | Same reason: the stress is on "kay". | [TDK dictionary (ka'ybolmak); Wiktionary /ˈkaj.boɫ.mak/](https://sozluk.gov.tr/gts?ara=kaybolmak) |
| Nerelisiniz? (`nerelisiniz`, breakdown (-siniz)) ✅ | си-ни́з | си-низ (no stress mark) | The ending -siniz "you are" never takes the stress. The main reading on the same card already has it without stress. | [Wikipedia, Turkish phonology (copular suffixes)](https://en.wikipedia.org/wiki/Turkish_phonology) |
| Ambulans çağırın! (`ambulans-cagirin`, soundRu and breakdown) ✅ | ам-бу-ла́нс | ам-бу-ля́нс | The l in this French word is soft. "ла" gives a hard l. | [TDK dictionary ("l ince okunur": the l is read soft)](https://sozluk.gov.tr/gts?ara=ambulans) |
| plaj (`j-zh`, examples and rule: soundRu) ✅ | плаж | пляж | The l in this French word is soft, just as in the Russian "пляж". | [TDK dictionary ("l ince okunur": the l is read soft)](https://sozluk.gov.tr/gts?ara=plaj) |
| hala (aunt) (`circumflex`, examples and rule: soundRu, ipa) ⏸ | ха-ла́ | ха́-ла (IPA /ˈha.la/) | Hala "father's sister" has the stress on the first syllable, like anne, teyze and abla. So hâlâ and hala differ in vowel length and the soft l, not in stress. Three sources agree on this. Only Wiktionary shows the stress at the end. | [TDK dictionary (ha'la); also Wikipedia, Turkish phonology, and Türk Edebiyatı (https://www.turkedebiyati.org/?p=13917)](https://sozluk.gov.tr/gts?ara=hala) |
| cami, acil, Cuma (`c-dj`, examples (and Cuma in the rule): soundRu, ipa) ✅ | джа-ми́ | cami джаа-ми́ (/d͡ʒaː.ˈmi/), acil аа-джи́ль (/aː.ˈd͡ʒil/), Cuma джу-маа́ (/d͡ʒu.ˈmaː/) | These three Arabic words have a long "a". The app writes long vowels with two letters elsewhere. The spelling does not show the length. | [TDK dictionary (ca:mi, a:cil, cuma:); Wiktionary, cami [dʒaːˈmi]](https://sozluk.gov.tr/gts?ara=cami) |

### Unsure: ask a native speaker

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| Hepsi ne kadar? (`hepsi-ne-kadar`, soundRu (also ipa and soundEn) and breakdown) | хэп-си́ | perhaps хэ́п-си (IPA /ˈhep.si/, English "HEP-see") | The two sources disagree. The official Turkish dictionary marks the stress on the first syllable (he'psi), Wiktionary shows it on the last one. The official dictionary is more likely right, but a native speaker should confirm. | [TDK dictionary (he'psi); Wiktionary /hepˈsi/](https://sozluk.gov.tr/gts?ara=hepsi) |
| Kendimi iyi hissetmiyorum. (`kendimi-iyi-hissetmiyorum`, soundRu (also ipa and soundEn) and breakdown) | хис-сэ́т-ми-йо-рум | perhaps хи́с-сэт-ми-йо-рум | Hissetmek has the stress on "his" (TDK hi'ssetmek). But the negative ending -mi- can pull the stress to the syllable before it. The sources do not say which wins in this word. | [TDK dictionary (hi'ssetmek); Wikipedia, Turkish phonology](https://sozluk.gov.tr/gts?ara=hissetmek) |
| Ne kadar? (`ne-kadar-price`, soundRu (also ipa and soundEn)) | нэ ка-да́р | perhaps нэ́ ка-дар (IPA /ˈne ka.daɾ/) | Wiktionary puts the stress on "ne". The official dictionary gives no stress for this expression, so one source is not enough. | [Wiktionary /ˈne kɑdɑɾ/](https://en.wiktionary.org/wiki/ne%20kadar) |

### Repeated mistakes (script count over the whole language)

| Problem | Cards | Which |
|---|---|---|
| Stress on the last syllable of "I" and "we" forms like ederim, dilerim, gidebilirim, görüşürüz. It should be one syllable earlier. ✅ | 6 of all 303 Turkish cards | `sehir-merkezine-nasil-gidebilirim`, `yarin-gorusuruz`, `tesekkur-ederim`, `tesekkurler`, `rica-ederim`, `ozur-dilerim` |
| A long vowel in a word of Arabic or Persian origin is shown as short, because the spelling does not mark it. Words: eczane, cami, acil, cuma, dakika, nisan, bazen, zaten, lazım, rica, afiyet, abi. All are marked long in the TDK dictionary. This is one decision for the whole language: either double these vowels too, or say in the language doc that the length is left out. ✅ | 17 of all 303 Turkish cards | `nerede-phrase`, `bir-dakika-lutfen`, `bes-dakika-sonra`, `c-dj`, `lazim`, `rica-ederim`, `afiyet-olsun`, `abi`, `acil-cikis`, `eczane`, `nobetci-eczane`, `cuma`, `cumartesi`, `nisan`, `zaten`, `bazen`, `dakika` |
| Çarşamba and perşembe stressed in the middle instead of at the end. ✅ | 2 of all 303 Turkish cards | `carsamba`, `persembe` |
| A soft l in a borrowed word is written with a hard "ла" (plaj, ambulans, lazım, selam). ✅ | 4 of all 303 Turkish cards | `ambulans-cagirin`, `j-zh`, `lazim`, `selam` |
| Hala "aunt" stressed on the last syllable instead of the first. ⏸ | 2 of all 303 Turkish cards | `circumflex`, `hala-still` |
| The word breakdown puts a stress mark on an ending that has none in the card's own main reading (-siniz, -sınız, -iniz), or on the wrong vowel (-iyor). ✅ | 5 of all 303 Turkish cards | `nasilsiniz`, `nerelisiniz`, `istiyorum`, `itiniz`, `cekiniz` |
| The signs girilmez and sigara içilmez stressed before -mez instead of on it. ✅ | 2 of all 303 Turkish cards | `girilmez`, `sigara-icilmez` |
| UNSURE: ne kadar stressed on "kadar" instead of "ne". ⏸ | 4 of all 303 Turkish cards | `ne-kadar-price`, `bir-bilet-ne-kadar`, `hepsi-ne-kadar`, `ne-kadar` |

### Confirmed mistakes noticed outside the sample

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| perşembe (`persembe`, soundRu (also ipa and soundEn)) ✅ | пэр-шэ́м-бэ | пэр-шэм-бэ́ (IPA /peɾ.ʃem.ˈbe/) | Same mistake as çarşamba. Only the town Perşembe has the stress in the middle. | [Wiktionary /pæɾʃæmˈbe/; TDK has separate entries for the day and the town (https://sozluk.gov.tr/gts?ara=per%C5%9Fembe)](https://en.wiktionary.org/wiki/per%C5%9Fembe) |
| teşekkür ederim (`tesekkur-ederim`, soundRu (also ipa and soundEn) and breakdown) ✅ | э-дэ-ри́м | э-дэ́-рим (IPA /e.ˈde.ɾim/) | The ending for "I" never takes the stress after the -ir/-er form. The stress stays one syllable earlier, as in buLUrum "I find" and geLIrim "I come". Wiktionary shows final stress for this phrase, against its own entry for gelirim. | [Wikipedia, Turkish phonology (copular suffixes); Wiktionary, gelirim (verb) /ɟeˈli.ɾim/](https://en.wikipedia.org/wiki/Turkish_phonology) |
| rica ederim (`rica-ederim`, soundRu (also ipa and soundEn) and breakdown) ✅ | э-дэ-ри́м | э-дэ́-рим (IPA /e.ˈde.ɾim/) | The ending for "I" never takes the stress after the -ir/-er form. The stress stays one syllable earlier, as in buLUrum "I find" and geLIrim "I come". | [Wikipedia, Turkish phonology (copular suffixes); Wiktionary, gelirim (verb) /ɟeˈli.ɾim/](https://en.wikipedia.org/wiki/Turkish_phonology) |
| özür dilerim (`ozur-dilerim`, soundRu (also ipa and soundEn) and breakdown) ✅ | ди-лэ-ри́м | ди-лэ́-рим (IPA /di.ˈle.ɾim/) | The ending for "I" never takes the stress after the -ir/-er form. The stress stays one syllable earlier, as in buLUrum "I find" and geLIrim "I come". | [Wikipedia, Turkish phonology (copular suffixes); Wiktionary, gelirim (verb) /ɟeˈli.ɾim/](https://en.wikipedia.org/wiki/Turkish_phonology) |
| girilmez (`girilmez`, soundRu (also ipa and soundEn)) ✅ | ги-ри́ль-мэз | ги-риль-мэ́з (IPA /ɡi.ɾil.ˈmez/) | In this tense the negative ending -mez takes the stress itself. It is the exception to the rule "stress before the negative". | [Wikipedia, Turkish phonology (sönMEZ)](https://en.wikipedia.org/wiki/Turkish_phonology) |
| sigara içilmez (`sigara-icilmez`, soundRu (also ipa and soundEn)) ✅ | и-чи́ль-мэз | и-чиль-мэ́з (IPA /i.t͡ʃil.ˈmez/) | In this tense the negative ending -mez takes the stress itself. It is the exception to the rule "stress before the negative". | [Wikipedia, Turkish phonology (sönMEZ)](https://en.wikipedia.org/wiki/Turkish_phonology) |
| istiyorum (`istiyorum`, breakdown (-iyor)) ✅ | и-йо́р | и́-йор | The ending -iyor is stressed on its first vowel. The main reading on the same card already has it right. | [Wikipedia, Turkish phonology (accented suffixes)](https://en.wikipedia.org/wiki/Turkish_phonology) |
| Nasılsınız? (`nasilsiniz`, breakdown (-sınız)) ✅ | сы-ны́з | сы-ныз (no stress mark) | The ending "you are" never takes the stress. The main reading on the same card has it right. | [Wikipedia, Turkish phonology (copular suffixes)](https://en.wikipedia.org/wiki/Turkish_phonology) |
| veya (`veya`, soundRu (also ipa and soundEn)) ✅ | вэ-я́ | вэ́-я (IPA /ˈve.ja/) | The official dictionary marks the stress on the first syllable. | [TDK dictionary (ve'ya:)](https://sozluk.gov.tr/gts?ara=veya) |
| hâlâ (`hala-still`, context (reading of hala)) ⏸ | ха-ла́ | ха́-ла | Hala "aunt" has the stress on the first syllable. Same mistake as on the reading card. | [TDK dictionary (ha'la); Wikipedia, Turkish phonology](https://sozluk.gov.tr/gts?ara=hala) |
| lazım (`lazim`, soundRu) ✅ | ла-зы́м | ляа-зы́м (IPA /laː.ˈzɯm/) | The l is soft and the "a" is long. | [TDK dictionary (la:zım, "l ince okunur")](https://sozluk.gov.tr/gts?ara=laz%C4%B1m) |
| selam (`selam`, soundRu) ✅ | сэ-ла́м | сэ-ля́м | The l is soft. | [TDK dictionary ("l ince okunur")](https://sozluk.gov.tr/gts?ara=selam) |

### Unsure, outside the sample

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| Tekrar eder misiniz? (`tekrar-eder-misiniz`, soundRu (also ipa and soundEn)) | тэк-ра́р | perhaps тэ́к-рар | As an adverb ("again") tekrar is listed with first-syllable stress on a Turkish grammar page. The official dictionary shows no stress mark. | [Türk Edebiyatı, "Vurgu ve Çeşitleri"](https://www.turkedebiyati.org/?p=13917) |

### Doubts on the cards that a source now settles

- `soft-g`: Both readings of değil are correct, with and without a light "й" (/ˈde.il/, /ˈde.jil/). The card can stay as it is. (Wiktionary, https://en.wiktionary.org/wiki/de%C4%9Fil)
- `abla`: Yes, the stress is on the first syllable. The card is right. (TDK dictionary (a'bla), https://sozluk.gov.tr/gts?ara=abla)
- `affedersiniz`: The stress is on "дэр". The ending -siniz never takes it. The card is right. (Wikipedia, Turkish phonology (copular suffixes), https://en.wikipedia.org/wiki/Turkish_phonology)
- `sali`: The stress is on the last syllable. The card is right. (Wiktionary /saˈɫɯ/, https://en.wiktionary.org/wiki/sal%C4%B1)

### Could not verify

- The audio was not listened to.
- Göksel and Kerslake's Turkish grammar, the standard work on stress, could not be opened. The stress rules rest on Wikipedia, the TDK dictionary and Wiktionary.
- TDK marks stress only on some irregular words, and Wiktionary sometimes generates it automatically. For hala "aunt" three sources agree against Wiktionary; for hepsi it is one against one. A native speaker should hear both, and önce, before they are changed.
- Haziran: TDK gives a long "i", Wiktionary says the length is optional. It was not counted as a mistake.
- Numbers 11-19: Wiktionary stresses "on" (ON yedi). Wikipedia says speakers differ, so the cards were not counted as wrong.
- Outside the sample, mayıs, hemen, sıfır, yukarı, aşağı and kredi differ from a source or have no source for their stress. They were not settled.
- The claim that anlamadım is used more often than anlamıyorum was not checked, nor were the notes about duty pharmacies, bank cards and tea glasses, or the emergency number 112.
- How natural the 30 phrases sound, and the stress in whole sentences, were judged without a source.

## Armenian

> **Fixed on 24 December 2026:** all confirmed and repeated mistakes, on 64 cards and in the number practice (11, 14 to 17, and 90 to 99). Every Armenian word with բ, դ, գ or ջ was looked up in Wiktionary again. That found two more cards with the same mistake, which are fixed too: `argelvum-e` and `seghan-yerku-hogu`. So is `koghqin`, which had the same ղ mistake as `zeghch`. The rules in `docs/13-armenian.md` were corrected. The two recordings of the letter յ were made again with its new name, "hi".
> **Still open:** the three UNSURE items (the hidden "uh" in կրկնեք and կանգնեք, and the դ in խնդրում), and the weekdays in -շաբթի, need a native speaker. Everything under "Could not verify" is also unchanged.
> The text below shows the cards as they were before the fixes.

Checked: 40 letters, 40 words, 30 phrases, 9 reading. 122 of the 144 different words in the sampled readings had a dictionary pronunciation to compare with (255 of 312 in the whole language). All 40 letter cards were checked: every capital, number value, Western sound and the order are right, and no letter is missing. ու and և come last as extra cards, while the modern alphabet puts them at places 34 and 37.

**Full check: only part.** 25 of the 119 sampled cards (21%) have a confirmed mistake, but almost all are in the readings and come from the same few rules. No wrong translation or spelling was found. Fix the rules, then re-check the reading of every Armenian card against the dictionary.

### Confirmed mistakes

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| առաջին (`arajin`, ipa, soundEn, soundRu) ✅ | /ɑ.rɑˈd͡ʒin/ | /ɑ.rɑˈt͡ʃʰin/, ah-rah-CHEEN, а-ра-чи́н | The letter ջ is written voiced but is read as breathy "ch" in this word. | [Wiktionary: առաջին](https://en.wiktionary.org/wiki/%D5%A1%D5%BC%D5%A1%D5%BB%D5%AB%D5%B6) |
| առաջին (`arajin`, context) ✅ | {{-երորդ\|э-ро́рд\|-ый}} | {{-երորդ\|э-рорт\|-ый}} (no stress on the ending) | The ending ends in a breathy "t" sound, and in numbers like "fifth" the stress falls before it, not on it. | [Wiktionary: հինգերորդ](https://en.wiktionary.org/wiki/%D5%B0%D5%AB%D5%B6%D5%A3%D5%A5%D6%80%D5%B8%D6%80%D5%A4) |
| արդեն (`arden`, ipa, soundEn, soundRu) ✅ | /ɑɾˈdɛn/ | /ɑɾˈtʰɛn/, ahr-TEN, ар-тэ́н | The letter դ is written voiced but is read as breathy "t" in this word. | [Wiktionary: արդեն](https://en.wiktionary.org/wiki/%D5%A1%D6%80%D5%A4%D5%A5%D5%B6) |
| երկրորդ (`yerkrord`, ipa, soundEn, soundRu) ✅ | /jɛɾ.kəˈɾɔɾd/ | /jɛɾkˈɾɔɾtʰ/, yerk-RORT, ерк-ро́рт | There is no hidden "uh" after կ, and the final դ is read as breathy "t". | [Wiktionary: երկրորդ](https://en.wiktionary.org/wiki/%D5%A5%D6%80%D5%AF%D6%80%D5%B8%D6%80%D5%A4) |
| տասնվեց (`tasnvets`, ipa, soundEn, soundRu) ✅ | /tɑ.sənˈvɛt͡sʰ/ | /tɑs.nəˈvɛt͡sʰ/, tahs-nuh-VETS, тас-ны-вэ́ц | The hidden "uh" comes after ն, not before it. The card already marked this place as doubtful. | [Wiktionary: տասնվեց](https://en.wiktionary.org/wiki/%D5%BF%D5%A1%D5%BD%D5%B6%D5%BE%D5%A5%D6%81) |
| երկուշաբթի (`yerkushabti`, context) ✅ | {{շաբաթ\|ша-ба́т\|неделя; суббота}} | {{շաբաթ\|ша-па́т\|неделя; суббота}} | The letter բ is written voiced but is read as breathy "p" in this word. | [Wiktionary: շաբաթ](https://en.wiktionary.org/wiki/%D5%B7%D5%A1%D5%A2%D5%A1%D5%A9) |
| օգնեցե՛ք (`ognetseq`, ipa, soundEn, soundRu) ✅ | /ɔɡ.nɛˈt͡sʰɛkʰ/ | /ɔkʰ.nɛˈt͡sʰɛkʰ/, ok-neh-TSEK, ок-нэ-цэ́к | In the verb օգնել (to help) the letter գ is read as breathy "k". This is a form of that verb. | [Wiktionary: օգնել](https://en.wiktionary.org/wiki/%D6%85%D5%A3%D5%B6%D5%A5%D5%AC) |
| Հաշիվը, խնդրեմ։ (`hashive-khndrem`, ipa, soundEn, soundRu, breakdown) ✅ | χənˈdɾɛm | χənˈtʰɾɛm, khuhn-TREM, хын-трэ́м | In խնդրեմ (please) the letter դ is read as breathy "t". | [Wiktionary: խնդրեմ](https://en.wiktionary.org/wiki/%D5%AD%D5%B6%D5%A4%D6%80%D5%A5%D5%B4) |
| Այստեղ կանգնեք, խնդրեմ։ (`aystegh-kangneq`, ipa, soundEn, soundRu, breakdown) ✅ | χənˈdɾɛm | χənˈtʰɾɛm, khuhn-TREM, хын-трэ́м | In խնդրեմ (please) the letter դ is read as breathy "t". | [Wiktionary: խնդրեմ](https://en.wiktionary.org/wiki/%D5%AD%D5%B6%D5%A4%D6%80%D5%A5%D5%B4) |
| Երկու տոմս, խնդրեմ։ (`yerku-toms`, ipa, soundEn, soundRu, breakdown) ✅ | χənˈdɾɛm | χənˈtʰɾɛm, khuhn-TREM, хын-трэ́м | In խնդրեմ (please) the letter դ is read as breathy "t". | [Wiktionary: խնդրեմ](https://en.wiktionary.org/wiki/%D5%AD%D5%B6%D5%A4%D6%80%D5%A5%D5%B4) |
| Ջուր, խնդրեմ։ (`jur-khndrem`, ipa, soundEn, soundRu, breakdown) ✅ | χənˈdɾɛm | χənˈtʰɾɛm, khuhn-TREM, хын-трэ́м | In խնդրեմ (please) the letter դ is read as breathy "t". | [Wiktionary: խնդրեմ](https://en.wiktionary.org/wiki/%D5%AD%D5%B6%D5%A4%D6%80%D5%A5%D5%B4) |
| Կրկնեք, խնդրեմ։ (`krkneq`, ipa, soundEn, soundRu, breakdown) ✅ | χənˈdɾɛm | χənˈtʰɾɛm, khuhn-TREM, хын-трэ́м | In խնդրեմ (please) the letter դ is read as breathy "t". | [Wiktionary: խնդրեմ](https://en.wiktionary.org/wiki/%D5%AD%D5%B6%D5%A4%D6%80%D5%A5%D5%B4) |
| Մենյուն, խնդրեմ։ (`menyun-khndrem`, ipa, soundEn, soundRu, breakdown) ✅ | χənˈdɾɛm | χənˈtʰɾɛm, khuhn-TREM, хын-трэ́м | In խնդրեմ (please) the letter դ is read as breathy "t". | [Wiktionary: խնդրեմ](https://en.wiktionary.org/wiki/%D5%AD%D5%B6%D5%A4%D6%80%D5%A5%D5%B4) |
| Կօգնե՞ք ինձ։ (`kogneq-indz`, ipa, soundEn, soundRu, breakdown) ✅ | kɔɡˈnɛkʰ | kɔkʰˈnɛkʰ, kok-NEK, кок-нэ́к | In the verb օգնել (to help) the letter գ is read as breathy "k". This is a form of that verb. | [Wiktionary: օգնել](https://en.wiktionary.org/wiki/%D6%85%D5%A3%D5%B6%D5%A5%D5%AC) |
| Ինձ օգնություն է պետք։ (`ognutyun-e-petq`, ipa, soundEn, soundRu, breakdown) ✅ | ɔɡ.nuˈtʰjun | ɔkʰ.nuˈtʰjun, ok-noo-TYOON, ок-ну-тю́н | In օգնություն (help) the letter գ is read as breathy "k". | [Wiktionary: օգնություն](https://en.wiktionary.org/wiki/%D6%85%D5%A3%D5%B6%D5%B8%D6%82%D5%A9%D5%B5%D5%B8%D6%82%D5%B6) |
| Read it as it is written (`tip-phonetic`, rule) ✅ | все они — на следующих карточках | Add one more rule: in many words բ, դ, գ, ջ are read as breathy փ, թ, ք, չ (for example արդեն, երբ, աջ). | The card says all the rules are covered. This common one is missing everywhere in the app, and many readings are wrong because of it. | [Wikipedia: Eastern Armenian; Journal of the IPA (Seyfarth et al.), note 7](https://en.wikipedia.org/wiki/Eastern_Armenian) |
| Look-alike letters (`tip-lookalikes`, rule) ✅ | у {{ռ\|р}} и {{ղ\|гх}} есть хвостик вниз, у {{ղ\|гх}} он с крючком | у {{ռ\|р}} хвостик вправо на строке, у {{ղ\|гх}} правая ножка уходит вниз и загнута вправо | The tail of ռ goes to the right along the line. Only ղ goes below the line. | The app's own fonts, Noto Sans Armenian and Noto Serif Armenian (letters drawn and looked at) |
| Look-alike letters (`tip-lookalikes`, rule) ✅ | {{զ\|з}} — с хвостиком вниз слева | {{զ\|з}} — с хвостиком вниз справа, загнутым вправо | The tail of զ is on the right side, not the left. | The app's own fonts, Noto Sans Armenian and Noto Serif Armenian (letters drawn and looked at) |
| Look-alike letters (`tip-lookalikes`, rule) ✅ | у {{ի\|и}} хвостик длиннее и загнут | {{ի\|и}} похожа на «h» с длинной прямой палочкой вниз, {{ւ\|в}} — маленькая палочка с ножкой вправо | The tail of ի is a long straight line. It is ւ that has a small foot to the right. | The app's own fonts, Noto Sans Armenian and Noto Serif Armenian (letters drawn and looked at) |
| Look-alike letters (`tip-lookalikes`, rule) ✅ | Заглавные {{Ս\|с}} и {{Տ\|т}} тоже похожи: у {{Տ\|т}} справа есть хвостик | Заглавная {{Ս\|с}} похожа на латинскую «U», а {{Տ\|т}} — на латинскую «S» | These two capitals do not look alike, and Տ has no tail on the right. | The app's own fonts, Noto Sans Armenian and Noto Serif Armenian (letters drawn and looked at) |
| զուգարան (`tip-lookalikes`, examples) ✅ | /zu.ɡɑˈɾɑn/ | /zu.kʰɑˈɾɑn/, зу-ка-ра́н | The letter գ is written voiced but is read as breathy "k" in this word. | [Wiktionary: զուգարան](https://en.wiktionary.org/wiki/%D5%A6%D5%B8%D6%82%D5%A3%D5%A1%D6%80%D5%A1%D5%B6) |
| Գևորգ (`tip-east-west`, rule) ✅ | {{Գևորգ\|гэ-во́рг\|Геворг}} | {{Գևորգ\|гэ-во́рк\|Геворг}} | The last գ is read as breathy "k" in Eastern Armenian too. | [Wiktionary: Գևորգ](https://en.wiktionary.org/wiki/%D4%B3%D6%87%D5%B8%D6%80%D5%A3) |
| The hidden “ə” sound (`tip-hidden-schwa`, rule) ✅ | и следующей идёт согласная, этот звук стоит в самом начале | и следующей идёт п, т, к, б, д или г, этот звук может стоять в самом начале (сегодня его часто не произносят) | The rule is too wide. In սխալ (mistake) the sound comes after the first letter, and the app itself reads շնորհակալություն as "шнор-". Before p, t, k, b, d, g the starting sound is optional in Eastern Armenian. | [Journal of the International Phonetic Association: Armenian (Yerevan Eastern and Beirut Western), Seyfarth et al.](https://doi.org/10.1017/S0025100323000130) |
| խնդրեմ (`tip-hidden-schwa`, rule, examples) ✅ | /χənˈdɾɛm/ | /χənˈtʰɾɛm/, хын-трэ́м (also inside the rule text) | In խնդրեմ (please) the letter դ is read as breathy "t". | [Wiktionary: խնդրեմ](https://en.wiktionary.org/wiki/%D5%AD%D5%B6%D5%A4%D6%80%D5%A5%D5%B4) |
| Stress is on the last syllable (`tip-stress`, rule) ✅ | Исключение — когда в последнем слоге звучит | Add a second exception: numbers with -երորդ from "fifth" up are stressed before the ending (հինգերորդ = һи́н-гэ-рорт), and so are a few common adverbs. | The card gives only one exception. Ordinal numbers are a well-known second one, and the app has eight of them with the wrong stress. | [Journal of the International Phonetic Association: Armenian (Yerevan Eastern and Beirut Western), Seyfarth et al.](https://doi.org/10.1017/S0025100323000130) |
| Օգնեցե՛ք (`tip-punctuation`, examples) ✅ | /ɔɡ.nɛˈt͡sʰɛkʰ/ | /ɔkʰ.nɛˈt͡sʰɛkʰ/, ок-нэ-цэ́к | In the verb օգնել (to help) the letter գ is read as breathy "k". | [Wiktionary: օգնել](https://en.wiktionary.org/wiki/%D6%85%D5%A3%D5%B6%D5%A5%D5%AC) |
| վարդ (`letter-vev`, examples) ✅ | /vɑɾd/ | /vɑɾtʰ/, варт | The last letter դ is read as breathy "t" in this word. | [Wiktionary: վարդ](https://en.wiktionary.org/wiki/%D5%BE%D5%A1%D6%80%D5%A4) |
| զուգարան (`letter-za`, examples) ✅ | /zu.ɡɑˈɾɑn/ | /zu.kʰɑˈɾɑn/, зу-ка-ра́н | The letter գ is written voiced but is read as breathy "k" in this word. | [Wiktionary: զուգարան](https://en.wiktionary.org/wiki/%D5%A6%D5%B8%D6%82%D5%A3%D5%A1%D6%80%D5%A1%D5%B6) |
| ճանապարհ (`letter-che`, examples) ✅ | /t͡ʃɑ.nɑˈpɑɾh/ | /t͡ʃɑ.nɑˈpɑɾ/, ча-на-па́р | The final հ is silent in this word. | [Wiktionary: ճանապարհ](https://en.wiktionary.org/wiki/%D5%B3%D5%A1%D5%B6%D5%A1%D5%BA%D5%A1%D6%80%D5%B0) |
| յ (`letter-yi`, name, say) ✅ | yi | hi (written հի) | Today the letter is called "hi" in both Eastern and Western Armenian. "Yi" is the old name. The recording says the old name too. | [Wikipedia: Armenian alphabet; Wiktionary: հի](https://en.wikipedia.org/wiki/Armenian_alphabet) |
| և (`letter-yev`, context) ✅ | Слитное написание {{ե\|э}} + {{վ\|в}} | Слитное написание {{ե\|э}} + {{ւ\|в}} | The joined letter was made from ե and the old letter ւ, not վ. Only the capital form is written with վ today. | [Wikipedia: Armenian alphabet](https://en.wikipedia.org/wiki/Armenian_alphabet) |

### Unsure: ask a native speaker

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| Կրկնեք, խնդրեմ։ (`krkneq`, ipa, soundEn, soundRu, breakdown) ⏸ | kəɾ.kəˈnɛkʰ | kəɾkˈnɛkʰ, kuhrk-NEK, кырк-нэ́к | The dictionary reads the verb կրկնել without a second hidden "uh". It does not give this exact form, so a native speaker should confirm. | [Wiktionary: կրկնել](https://en.wiktionary.org/wiki/%D5%AF%D6%80%D5%AF%D5%B6%D5%A5%D5%AC) |
| Այստեղ կանգնեք, խնդրեմ։ (`aystegh-kangneq`, ipa, soundEn, soundRu, breakdown) ⏸ | kɑŋ.ɡəˈnɛkʰ | kɑŋɡˈnɛkʰ, kahng-NEK, канг-нэ́к | The dictionary reads the verb կանգնել without a hidden "uh". It does not give this exact form, so a native speaker should confirm. | [Wiktionary: կանգնել](https://en.wiktionary.org/wiki/%D5%AF%D5%A1%D5%B6%D5%A3%D5%B6%D5%A5%D5%AC) |

### Repeated mistakes (script count over the whole language)

| Problem | Cards | Which |
|---|---|---|
| Written voiced letters (բ, դ, գ, ջ) that are really read as breathy p, t, k, ch in that word. All readings came from one letter-by-letter rule, so every such word is wrong. This count includes the word groups listed next. ✅ | 42 of 326 cards (all Armenian cards except About me) | `aj`, `arajin`, `arden`, `aystegh-kangneq`, `chorrord`, `haryurerord`, `hashive-khndrem`, `hingerord`, `innerord`, `jur-khndrem`, `khndrem`, `kogneq-indz`, `krkneq`, `letter-vev`, `letter-za`, `mek-surch`, `menyun-khndrem`, `ognetseq`, `ognutyun-e-petq`, `qsanerord`, `shabat`, `shtap-ognutyun`, `tasnerord`, `tip-east-west`, `tip-hidden-schwa`, `tip-lookalikes`, `tip-punctuation`, `urbat`, `uterord`, `verjin`, `vetserord`, `voghjuyn`, `vortegh-e-zugarane`, `yerb`, `yerbemn`, `yerbeq`, `yerkrord`, `yerku-toms`, `yerkushabti`, `yerrord` … |
| խնդրեմ (please) read with "d" instead of breathy "t" ✅ | 9 of 326 cards (all Armenian cards except About me) | `aystegh-kangneq`, `hashive-khndrem`, `jur-khndrem`, `khndrem`, `krkneq`, `mek-surch`, `menyun-khndrem`, `tip-hidden-schwa`, `yerku-toms` |
| Words from օգնել (to help) read with "g" instead of breathy "k" ✅ | 5 of 326 cards (all Armenian cards except About me) | `kogneq-indz`, `ognetseq`, `ognutyun-e-petq`, `shtap-ognutyun`, `tip-punctuation` |
| զուգարան (toilet) read with "g" instead of breathy "k" ✅ | 4 of 326 cards (all Armenian cards except About me) | `letter-za`, `tip-lookalikes`, `vortegh-e-zugarane`, `zugaran` |
| Ordinal numbers ending in -րդ read with "d" instead of breathy "t" ✅ | 12 of 326 cards (all Armenian cards except About me) | `arajin`, `yerkrord`, `yerrord`, `chorrord`, `hingerord`, `vetserord`, `yoterord`, `uterord`, `innerord`, `tasnerord`, `qsanerord`, `haryurerord` |
| Ordinal numbers with -երորդ stressed on the ending instead of before it ✅ | 9 of 326 cards (all Armenian cards except About me) | `hingerord`, `vetserord`, `yoterord`, `uterord`, `innerord`, `tasnerord`, `qsanerord`, `haryurerord`, `arajin` |
| Numbers 11 and 14 to 17: hidden "uh" put before ն instead of after it ✅ | 7 of 326 cards (all Armenian cards except About me) | `rule-teens`, `tasnchors`, `tasnhing`, `tasnmek`, `tasnvets`, `tasnyot`, `tasy` |

### Confirmed mistakes noticed outside the sample

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| աջ (`aj`, ipa, soundEn, soundRu) ✅ | /ɑd͡ʒ/ | /ɑt͡ʃʰ/, ahch, ач | The written voiced letter is read as a breathy one in this word. | [Wiktionary: աջ](https://en.wiktionary.org/wiki/%D5%A1%D5%BB) |
| վերջին (`verjin`, ipa, soundEn, soundRu) ✅ | /vɛɾˈd͡ʒin/ | /vɛɾˈt͡ʃʰin/, ver-CHEEN, вэр-чи́н | The written voiced letter is read as a breathy one in this word. | [Wiktionary: վերջին](https://en.wiktionary.org/wiki/%D5%BE%D5%A5%D6%80%D5%BB%D5%AB%D5%B6) |
| երբ (`yerb`, ipa, soundEn, soundRu) ✅ | /jɛɾb/ | /jɛɾpʰ/, yerp, ерп | The written voiced letter is read as a breathy one in this word. | [Wiktionary: երբ](https://en.wiktionary.org/wiki/%D5%A5%D6%80%D5%A2) |
| երբեք (`yerbeq`, ipa, soundEn, soundRu) ✅ | /jɛɾˈbɛkʰ/ | /jɛɾˈpʰɛkʰ/, yer-PEK, ер-пэ́к | The written voiced letter is read as a breathy one in this word. | [Wiktionary: երբեք](https://en.wiktionary.org/wiki/%D5%A5%D6%80%D5%A2%D5%A5%D6%84) |
| երբեմն (`yerbemn`, ipa, soundEn, soundRu) ✅ | /jɛɾˈbɛ.mən/ | /jɛɾˈpʰɛ.mən/, yer-PEH-muhn, ер-пэ́-мын | The written voiced letter is read as a breathy one in this word. | [Wiktionary: երբեմն](https://en.wiktionary.org/wiki/%D5%A5%D6%80%D5%A2%D5%A5%D5%B4%D5%B6) |
| ողջույն (`voghjuyn`, ipa, soundEn, soundRu) ✅ | /vɔʁˈd͡ʒujn/ | /vɔχˈt͡ʃʰujn/, vokh-CHOOYN, вох-чу́йн | Both ղ and ջ lose their voice in this word. | [Wiktionary: ողջույն](https://en.wiktionary.org/wiki/%D5%B8%D5%B2%D5%BB%D5%B8%D6%82%D5%B5%D5%B6) |
| զեղչ (`zeghch`, ipa, soundEn, soundRu) ✅ | /zɛʁt͡ʃʰ/ | /zɛχt͡ʃʰ/, zekhch, зэхч | Before չ the letter ղ is read as "kh". | [Wiktionary: զեղչ](https://en.wiktionary.org/wiki/%D5%A6%D5%A5%D5%B2%D5%B9) |
| շաբաթ (`shabat`, ipa, soundEn, soundRu) ✅ | /ʃɑˈbɑtʰ/ | /ʃɑˈpʰɑtʰ/, shah-PAHT, ша-па́т | The written voiced letter is read as a breathy one in this word. | [Wiktionary: շաբաթ](https://en.wiktionary.org/wiki/%D5%B7%D5%A1%D5%A2%D5%A1%D5%A9) |
| ուրբաթ (`urbat`, ipa, soundEn, soundRu) ✅ | /uɾˈbɑtʰ/ | /uɾˈpʰɑtʰ/, oor-PAHT, ур-па́т | The written voiced letter is read as a breathy one in this word. | [Wiktionary: ուրբաթ](https://en.wiktionary.org/wiki/%D5%B8%D6%82%D6%80%D5%A2%D5%A1%D5%A9) |
| զուգարան (`zugaran`, ipa, soundEn, soundRu) ✅ | /zu.ɡɑˈɾɑn/ | /zu.kʰɑˈɾɑn/, zoo-kah-RAHN, зу-ка-ра́н | The written voiced letter is read as a breathy one in this word. | [Wiktionary: զուգարան](https://en.wiktionary.org/wiki/%D5%A6%D5%B8%D6%82%D5%A3%D5%A1%D6%80%D5%A1%D5%B6) |
| Որտե՞ղ է զուգարանը։ (`vortegh-e-zugarane`, ipa, soundEn, soundRu) ✅ | zu.ɡɑˈɾɑ.nə | zu.kʰɑˈɾɑ.nə, zoo-kah-RAH-nuh, зу-ка-ра́-ны | The written voiced letter is read as a breathy one in this word. | [Wiktionary: զուգարան](https://en.wiktionary.org/wiki/%D5%A6%D5%B8%D6%82%D5%A3%D5%A1%D6%80%D5%A1%D5%B6) |
| խնդրեմ (`khndrem`, ipa, soundEn, soundRu) ✅ | /χənˈdɾɛm/ | /χənˈtʰɾɛm/, khuhn-TREM, хын-трэ́м | The written voiced letter is read as a breathy one in this word. | [Wiktionary: խնդրեմ](https://en.wiktionary.org/wiki/%D5%AD%D5%B6%D5%A4%D6%80%D5%A5%D5%B4) |
| Մեկ սուրճ, խնդրեմ։ (`mek-surch`, ipa, soundEn, soundRu) ✅ | χənˈdɾɛm | χənˈtʰɾɛm, khuhn-TREM, хын-трэ́м | The written voiced letter is read as a breathy one in this word. | [Wiktionary: խնդրեմ](https://en.wiktionary.org/wiki/%D5%AD%D5%B6%D5%A4%D6%80%D5%A5%D5%B4) |
| Շտապ օգնություն կանչեք։ (`shtap-ognutyun`, ipa, soundEn, soundRu) ✅ | ɔɡ.nuˈtʰjun | ɔkʰ.nuˈtʰjun, ok-noo-TYOON, ок-ну-тю́н | The written voiced letter is read as a breathy one in this word. | [Wiktionary: օգնություն](https://en.wiktionary.org/wiki/%D6%85%D5%A3%D5%B6%D5%B8%D6%82%D5%A9%D5%B5%D5%B8%D6%82%D5%B6) |
| երրորդ (`yerrord`, ipa, soundEn, soundRu) ✅ | /jɛɾˈɾɔɾd/ | /jɛɾˈɾɔɾtʰ/, yer-RORT, ер-ро́рт | The final դ is read as breathy "t". | [Wiktionary: երրորդ](https://en.wiktionary.org/wiki/%D5%A5%D6%80%D6%80%D5%B8%D6%80%D5%A4) |
| չորրորդ (`chorrord`, ipa, soundEn, soundRu) ✅ | /t͡ʃʰɔɾˈɾɔɾd/ | /t͡ʃʰɔɾˈɾɔɾtʰ/, chor-RORT, чор-ро́рт | The final դ is read as breathy "t". | [Wiktionary: չորրորդ](https://en.wiktionary.org/wiki/%D5%B9%D5%B8%D6%80%D6%80%D5%B8%D6%80%D5%A4) |
| հինգերորդ (`hingerord`, ipa, soundEn, soundRu) ✅ | /hiŋ.ɡɛˈɾɔɾd/ | /ˈhiŋ.ɡɛ.ɾɔɾtʰ/, HEEN-geh-rort, һи́н-гэ-рорт | The stress falls before the ending -երորդ, and the final դ is read as breathy "t". | [Wiktionary: հինգերորդ](https://en.wiktionary.org/wiki/%D5%B0%D5%AB%D5%B6%D5%A3%D5%A5%D6%80%D5%B8%D6%80%D5%A4) |
| վեցերորդ (`vetserord`, ipa, soundEn, soundRu) ✅ | /vɛ.t͡sʰɛˈɾɔɾd/ | /ˈvɛ.t͡sʰɛ.ɾɔɾtʰ/, VEH-tseh-rort, вэ́-цэ-рорт | The stress falls before the ending -երորդ, and the final դ is read as breathy "t". | [Wiktionary: վեցերորդ](https://en.wiktionary.org/wiki/%D5%BE%D5%A5%D6%81%D5%A5%D6%80%D5%B8%D6%80%D5%A4) |
| յոթերորդ (`yoterord`, ipa, soundEn, soundRu) ✅ | /jɔ.tʰɛˈɾɔɾd/ | /ˈjɔ.tʰɛ.ɾɔɾtʰ/, YOH-teh-rort, йо́-тэ-рорт | The stress falls before the ending -երորդ, and the final դ is read as breathy "t". | [Wiktionary: յոթերորդ](https://en.wiktionary.org/wiki/%D5%B5%D5%B8%D5%A9%D5%A5%D6%80%D5%B8%D6%80%D5%A4) |
| ութերորդ (`uterord`, ipa, soundEn, soundRu) ✅ | /u.tʰɛˈɾɔɾd/ | /ˈu.tʰɛ.ɾɔɾtʰ/, OO-teh-rort, у́-тэ-рорт | The stress falls before the ending -երորդ, and the final դ is read as breathy "t". | [Wiktionary: ութերորդ](https://en.wiktionary.org/wiki/%D5%B8%D6%82%D5%A9%D5%A5%D6%80%D5%B8%D6%80%D5%A4) |
| իններորդ (`innerord`, ipa, soundEn, soundRu) ✅ | /in.nɛˈɾɔɾd/ | /ˈin.nɛ.ɾɔɾtʰ/, EEN-neh-rort, и́н-нэ-рорт | The stress falls before the ending -երորդ, and the final դ is read as breathy "t". | [Wiktionary: իններորդ](https://en.wiktionary.org/wiki/%D5%AB%D5%B6%D5%B6%D5%A5%D6%80%D5%B8%D6%80%D5%A4) |
| տասներորդ (`tasnerord`, ipa, soundEn, soundRu) ✅ | /tɑs.nɛˈɾɔɾd/ | /ˈtɑs.nɛ.ɾɔɾtʰ/, TAHS-neh-rort, та́с-нэ-рорт | The stress falls before the ending -երորդ, and the final դ is read as breathy "t". | [Wiktionary: տասներորդ](https://en.wiktionary.org/wiki/%D5%BF%D5%A1%D5%BD%D5%B6%D5%A5%D6%80%D5%B8%D6%80%D5%A4) |
| քսաներորդ (`qsanerord`, ipa, soundEn, soundRu) ✅ | /kʰə.sɑ.nɛˈɾɔɾd/ | /kʰəˈsɑ.nɛ.ɾɔɾtʰ/, kuh-SAH-neh-rort, кы-са́-нэ-рорт | The stress falls before the ending -երորդ, and the final դ is read as breathy "t". | [Wiktionary: քսաներորդ](https://en.wiktionary.org/wiki/%D6%84%D5%BD%D5%A1%D5%B6%D5%A5%D6%80%D5%B8%D6%80%D5%A4) |
| հարյուրերորդ (`haryurerord`, ipa, soundEn, soundRu) ✅ | /hɑɾ.ju.ɾɛˈɾɔɾd/ | /hɑɾˈju.ɾɛ.ɾɔɾtʰ/, hahr-YOO-reh-rort, һар-ю́-рэ-рорт | The stress falls before the ending -երորդ, and the final դ is read as breathy "t". | [Wiktionary: հարյուրերորդ](https://en.wiktionary.org/wiki/%D5%B0%D5%A1%D6%80%D5%B5%D5%B8%D6%82%D6%80%D5%A5%D6%80%D5%B8%D6%80%D5%A4) |
| տասնմեկ (`tasnmek`, ipa, soundEn, soundRu) ✅ | /tɑ.sənˈmɛk/ | /tɑs.nəˈmɛk/, tahs-nuh-MEK, тас-ны-мэ́к | The hidden "uh" comes after ն, not before it. | [Wiktionary: տասնմեկ](https://en.wiktionary.org/wiki/%D5%BF%D5%A1%D5%BD%D5%B6%D5%B4%D5%A5%D5%AF) |
| տասնչորս (`tasnchors`, ipa, soundEn, soundRu) ✅ | /tɑ.sənˈt͡ʃʰɔɾs/ | /tɑs.nəˈt͡ʃʰɔɾs/, tahs-nuh-CHORS, тас-ны-чо́рс | The hidden "uh" comes after ն, not before it. | [Wiktionary: տասնչորս](https://en.wiktionary.org/wiki/%D5%BF%D5%A1%D5%BD%D5%B6%D5%B9%D5%B8%D6%80%D5%BD) |
| տասնհինգ (`tasnhing`, ipa, soundEn, soundRu) ✅ | /tɑ.sənˈhiŋɡ/ | /tɑs.nəˈhiŋɡ/, tahs-nuh-HEENG, тас-ны-һи́нг | The hidden "uh" comes after ն, not before it. | [Wiktionary: տասնհինգ](https://en.wiktionary.org/wiki/%D5%BF%D5%A1%D5%BD%D5%B6%D5%B0%D5%AB%D5%B6%D5%A3) |
| տասնյոթ (`tasnyot`, ipa, soundEn, soundRu) ✅ | /tɑ.sənˈjɔtʰ/ | /tɑs.nəˈjɔtʰ/, tahs-nuh-YOT, тас-ны-йо́т | The hidden "uh" comes after ն, not before it. | [Wiktionary: տասնյոթ](https://en.wiktionary.org/wiki/%D5%BF%D5%A1%D5%BD%D5%B6%D5%B5%D5%B8%D5%A9) |
| տասն (`rule-teens`, rule, examples) ✅ | {{տասնմեկ\|та-сын-мэ́к\|11}} | {{տասնմեկ\|тас-ны-мэ́к\|11}} and the same for 15 | The hidden "uh" comes after ն, not before it. | [Wiktionary: տասնմեկ](https://en.wiktionary.org/wiki/%D5%BF%D5%A1%D5%BD%D5%B6%D5%B4%D5%A5%D5%AF) |
| տասը (`tasy`, context) ✅ | {{տասնմեկ\|та-сын-мэ́к\|одиннадцать}} | {{տասնմեկ\|тас-ны-мэ́к\|одиннадцать}} | The hidden "uh" comes after ն, not before it. | [Wiktionary: տասնմեկ](https://en.wiktionary.org/wiki/%D5%BF%D5%A1%D5%BD%D5%B6%D5%B4%D5%A5%D5%AF) |
| փետրվար (`petrvar`, ipa, soundEn, soundRu) ✅ | /pʰɛt.ɾəˈvɑɾ/ | /pʰɛ.təɾˈvɑɾ/, peh-tuhr-VAHR, пэ-тыр-ва́р | The hidden "uh" comes before ր, not after it. | [Wiktionary: փետրվար](https://en.wiktionary.org/wiki/%D6%83%D5%A5%D5%BF%D6%80%D5%BE%D5%A1%D6%80) |
| իննսուն (`innsun`, ipa, soundEn, soundRu) ✅ | /innˈsun/ | /in.nəˈsun/, een-nuh-SOON, ин-ны-су́н | There is a hidden "uh" after the double ն. | [Wiktionary: իննսուն](https://en.wiktionary.org/wiki/%D5%AB%D5%B6%D5%B6%D5%BD%D5%B8%D6%82%D5%B6) |

### Unsure, outside the sample

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| Խնդրում եմ, ավելի դանդաղ խոսեք։ (`aveli-dandagh`, ipa, soundEn, soundRu, breakdown) ⏸ | χənˈdɾum | χənˈtʰɾum, khuhn-TROOM, хын-тру́м | This is the same verb as խնդրեմ, where դ is read as breathy "t". The dictionary does not give this exact form. | [Wiktionary: խնդրեմ](https://en.wiktionary.org/wiki/%D5%AD%D5%B6%D5%A4%D6%80%D5%A5%D5%B4) |

### Doubts on the cards that a source now settles

- `letter-pe`: Standard Eastern Armenian has no throat-closing consonants like Georgian. Some speakers add it, but it is not required. The plain spelling is right. (Wikipedia: Eastern Armenian (quoting Dum-Tragut 2009); Journal of the IPA, Seyfarth et al.)
- `letter-ken`: Standard Eastern Armenian has no throat-closing consonants like Georgian. Some speakers add it, but it is not required. The plain spelling is right. (Wikipedia: Eastern Armenian (quoting Dum-Tragut 2009); Journal of the IPA, Seyfarth et al.)
- `letter-tyun`: Standard Eastern Armenian has no throat-closing consonants like Georgian. Some speakers add it, but it is not required. The plain spelling is right. (Wikipedia: Eastern Armenian (quoting Dum-Tragut 2009); Journal of the IPA, Seyfarth et al.)
- `letter-tsa`: Standard Eastern Armenian has no throat-closing consonants like Georgian. Some speakers add it, but it is not required. The plain spelling is right. (Wikipedia: Eastern Armenian (quoting Dum-Tragut 2009); Journal of the IPA, Seyfarth et al.)
- `letter-che`: Standard Eastern Armenian has no throat-closing consonants like Georgian. Some speakers add it, but it is not required. The plain spelling is right. (Wikipedia: Eastern Armenian (quoting Dum-Tragut 2009); Journal of the IPA, Seyfarth et al.)
- `letter-yi`: The modern name is "hi" in both Eastern and Western. See the finding. (Wikipedia: Armenian alphabet; Wiktionary: հի)
- `letter-vyun`: Both names are right. "Hyun" is the main one and "vyun" is an accepted second form. (Wiktionary: հյուն, վյուն; Wikipedia: Armenian alphabet)
- `letter-et`: The name ըթ is read ətʰ, as the card says. (Wiktionary: ըթ)
- `letter-u`: In the modern Armenian spelling ու is a separate letter, number 34, and և is number 37. In the old spelling they are not separate letters. (Wikipedia: Armenian alphabet)
- `yerkrord`: There is no hidden sound: jerk-RORT. See the finding. (Wiktionary: երկրորդ)
- `tasnerku`: The card is right: tas-ner-KU. In casual speech also tas-nuh-yer-KU. (Wiktionary: տասներկու)
- `tasnvets`: The hidden sound comes after ն: tas-nuh-VETS. See the finding. (Wiktionary: տասնվեց)
- `manr-chunem`: The card is right: MA-nuhr. (Wiktionary: մանր)
- `vaghe-ktesnvenq`: The hidden sound before վ is right: the dictionary reads the verb as tes-nuh-VEL. (Wiktionary: տեսնվել)
- `krkneq`: The dictionary reads the verb without a second hidden sound: kuhrk-NEL. See the unsure finding. (Wiktionary: կրկնել)
- `aystegh-kangneq`: The dictionary reads the verb without a hidden sound: kang-NEL. See the unsure finding. (Wiktionary: կանգնել)
- `vat-em-zgum`: Both readings exist. The starting "uh" is optional in Eastern Armenian and is often left out today. (Journal of the IPA, Seyfarth et al.; Wiktionary: զգալ)
- `zgushatsum`: Both readings exist. The starting "uh" is optional in Eastern Armenian and is often left out today. (Journal of the IPA, Seyfarth et al.; Wiktionary: զգուշացում)
- `tip-east-west`: The four Western readings in the examples are right. (Wiktionary: Պետրոս, Տիգրան, բարև, ջուր)
- `tip-three-way`: The meanings and sounds of all four example words are right. (Wiktionary: կար, քար, ճար, չար)
- `tip-lookalikes`: Checked against the app's fonts: four of the descriptions are wrong. See the findings. (Noto Sans Armenian and Noto Serif Armenian)
- `petrvar`: The hidden sound comes before ր: pe-tuhr-VAR. (Wiktionary: փետրվար)
- `innsun`: There is a hidden sound: in-nuh-SUN. (Wiktionary: իննսուն)

### Could not verify

- How natural the phrases sound was not checked with a native speaker, including the ones the cards already mark (hing-ropeits, aysqane, inchpes-hasnem-kentron).
- Weekdays with -շաբթի: Wiktionary's simple transcription has "b", as the cards do, but its exact one has breathy "p". So "shahp-TEE" / "шап-ти́" would be closer. Not counted as a mistake.
- Inflected forms such as ժամը, քանիսն or կտեսնվենք have no dictionary entry of their own. They were checked through their base word where possible.
- The place of the hidden sound in the clock phrases with the article ն (քանիսն է, երեքն է) could not be checked.
- The breakdown of 70 as "seven" + "-անասուն" was not found in any source.
- In Western Armenian ռ and ր now usually sound the same. The cards do not mention it. Wikipedia says both are still taught, so it is not counted as a mistake.
- After a vowel և is read "yev" (նաև = na-YEV), which the cards do not mention. No card in the app has such a word.
- The recordings were not listened to.
