# Accuracy check: every language except Georgian

This is a report only: no card, language doc or audio file was changed. Georgian has its own report, `docs/georgian-check-report.md`.

**What was checked:** a random sample picked by a script: up to 40 words, 20 verbs (with every row of their Forms tables), 30 phrases and 20 reading cards per language. For Armenian also all letter cards; for English 60 words and 30 phrases. "About me" was left out.

- **CONFIRMED**: a source supports the finding, and it is named.
- **UNSURE**: no source settles it. Ask a native speaker.

> **Not finished yet.** Still to do: Spanish, English, German, Dutch, Portuguese, Swedish, Norwegian Bokmål, Danish, Turkish, Armenian.

## Summary

| Language | Cards checked | Cards with confirmed mistakes | Cards I'm unsure about | Full check recommended? |
|---|---|---|---|---|
| Polish | 110 | 8 | 1 | Only part |
| French | 110 | 10 | 0 | Only part |
| **Total** | **220** | **18** | **1** | |

A card with both kinds of finding is counted once, under confirmed.

## Polish

Checked: 40 words, 20 verbs, 30 phrases, 20 reading. All 360 verb forms in the 20 tables match Wiktionary. Of the 123 words and reading examples compared, 112 had a dictionary pronunciation and 110 agreed; the other two were the stress of "chciałabym" and a difference in notation only. A script also compared 3164 IPA readings in the whole language with the spelling rules, and the stress in all three readings.

**Full check: only part.** Meanings, genders, verb forms and IPA are very reliable, and a script has already compared the readings of the whole language with the spelling rules. Fix the listed cards and the repeated preposition mistake; beyond that, only the free-text notes would be worth reading in full.

### Confirmed mistakes

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| Przed jedzeniem czy po jedzeniu? (`przed-jedzeniem-czy-po-jedzeniu`, soundRu (also ipa, soundEn and breakdown)) | пшэт е-дзэ́-ньем | пшэд е-дзэ́-ньем (IPA /pʂɛd jɛˈd͡zɛɲɛm/, soundEn "pshed yeh-DZEH-nyem") | The small prepositions w, z, bez, przez, nad, pod, od, przed keep their voiced last sound before a vowel, a voiced consonant, or m, n, l, r, j, ł. So it is "pshed", not "pshet". | [Wikipedia, Polish phonology ("always voiced before sonorants"); Wiktionary gives the same for "przed laty": /pʂɛd‿ˈla.tɨ/](https://en.wikipedia.org/wiki/Polish_phonology) |
| Nie ma gazu (`nie-ma-gazu`, context (reading of 992)) | дже́-вьен-чьсэт дже-вьен-дждже́-сьонт два | дже́-вьенчь-сэт дже-вьень-дже́-сьонт два | The reading is garbled: "чьсэт" and "дждже" cannot be read out. The number cards 900 and 90 already have the correct spelling. | The app's own spelling rules, docs/02-polish.md section 1 |
| biegam (`v-run`, ru) | Я бегаю, бегу | Я бегаю | "Biegam" is only "бегаю" (regularly, or around). "Бегу" is "biegnę", from the other verb "biec". The card's own note says this too. | [Wiktionary, biegać (the "indeterminate" verb; its partner for one direction is biec)](https://en.wiktionary.org/wiki/biegać) |
| gotuję (`v-cook`, context) | Значит именно «варить» | Значит и «готовить (еду)», и «варить, кипятить» | The first meaning of "gotować" is to cook food in general; boiling is the second. The note also contradicts the card's own translation "готовлю, варю". | [Wiktionary, gotować](https://en.wiktionary.org/wiki/gotować) |
| czekolada (`cz`, examples[1].soundRu) | че-ко-ла́-да | чэ-ко-ла́-да | In this app "че" stands for the soft Polish "cie", and hard "cz" + e is written "чэ". The mistake is on the very card that teaches the hard sound. | The app's own spelling rules, docs/02-polish.md section 1 |
| pieniądze (`dz`, examples[2].soundRu) | пье-нён-дзэ | пье-нё́н-дзэ | The stress mark is missing. The app marks the stress in every word of two or more syllables, and marks this same word correctly in the phrase "Chcę wypłacić pieniądze". | The app's own spelling rules, docs/02-polish.md section 1 |
| w trzcinie (`tw-chrzaszcz`, examples[3].ipa and examples[4].ipa) | ftʂt͡ɕiɲɛ | ˈftʂt͡ɕiɲɛ | The stress sign is missing in the IPA, both in the single word and in the full tongue twister. The Russian reading has it. | [Wiktionary, trzcinie: /ˈtʂt͡ɕi.ɲɛ/](https://en.wiktionary.org/wiki/trzcinie) |
| Jak rozpętałem drugą wojnę światową (`tw-brzeczyszczykiewicz`, doubt) | вой-нэ | во́й-нэ | The stress mark is missing in the film title in the note. | The app's own spelling rules, docs/02-polish.md section 1 |

### Unsure: ask a native speaker

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| źle (`z-acute`, examples[0].soundRu) | зьлэ | зьле | Most cards write Polish "le" as "ле", but some write "лэ". The app's rules call Polish l "light, closer to ль", which suggests "ле". A native speaker should choose one spelling. | The app's own spelling rules, docs/02-polish.md section 1 |

### Repeated mistakes (script count over the whole language)

| Problem | Cards | Which |
|---|---|---|
| The prepositions od, przed, bez, nad are read with a voiceless ending (от, пшэт, бэс, нат) before a voiced sound. They should be од, пшэд, бэз, над. Only the card "bez glutenu" has it right. Some hits are in the notes, others in the main reading. | 11 of all 1438 cards; 12 of them have such a preposition written as a separate word before a voiced sound | `przed-jedzeniem-czy-po-jedzeniu`, `jestesmy-otwarci-od-dziewiatej-do-osiemnastej`, `bez-miesa-prosze`, `mieszkam-tu-od-roku`, `od-razu`, `czy-jest-cos-przeciwbolowego`, `przed`, `recepta`, `bez`, `bez-cukru`, `morze` |
| No stress mark in the Russian reading of a word or abbreviation with two or more syllables (pieniądze, wojnę, and the abbreviations ON, PLN, WC). | 5 of all 1438 cards (main readings, examples and notes) | `dz`, `tw-brzeczyszczykiewicz`, `benzyna`, `zloty`, `toaleta` |
| UNSURE: Polish "le" is written "лэ" instead of the usual "ле". The word "ile" has both spellings on different cards. | 17 of all 1438 cards; about 140 cards write "ле" | `ile-to-kosztuje`, `zle-sie-czuje`, `ile-to-trwa`, `ile-kosztuje-bilet`, `poprosze-dwa-bilety`, `ile-masz-lat`, `z-acute`, `fioletowy`, `z-powrotem`, `ziemniaki`, `maslo`, `olej`, `kotlet-schabowy`, `ile`, `to`, `ale`, `bilet` |

### Confirmed mistakes noticed outside the sample

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| od razu (`od-razu`, ipa (also soundEn, soundRu)) | /ɔt ˈrazu/ | /ɔd ˈrazu/ (од ра́-зу, ohd RAH-zoo) | Same problem as in "przed jedzeniem": the preposition stays voiced before r. | [Wiktionary, od razu: /ɔd‿ˈra.zu/](https://en.wiktionary.org/wiki/od_razu) |
| weekend (`dzien-wolny`, context) | вэ-э́-кэнт | у̯и́-кэнт | Poles say "weekend" as in English, with a w sound. The app's own card "weekend" has the correct reading. | [Wiktionary, weekend: /ˈwi.kɛnt/](https://en.wiktionary.org/wiki/weekend) |
| Skąd jesteś? (`skad-pan-jest`, context) | е́с-тэщь | е́с-тэсь | The final "ś" is written "сь" everywhere else in the app, not "щь". | The app's own spelling rules, docs/02-polish.md section 1 |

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

Checked: 40 words, 20 verbs, 30 phrases, 20 reading. All 360 rows of the 20 Forms tables were compared with Wiktionary by script: 359 match and 1 is wrong. 107 words and reading examples had a dictionary entry with IPA, and all of them matched. So did the gender of the 24 nouns that had an entry. In all 1423 French cards the IPA was also compared with both sound-alikes by script.

**Full check: only part.** The main fields are very reliable: words, translations, genders, IPA and verb forms had almost no mistakes. 8 of the 10 cards with mistakes have them in the explanation notes, so a full check of the notes and reading rules is enough.

### Confirmed mistakes

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| je commence (`v-begin`, Forms table, present, "we") | nous commencons | nous commençons | The letter ç is missing. Without it the word would be read with a «k» sound. The note on the same card spells it correctly. The audio was made from the wrong spelling, so it should be made again. | [Wiktionary: commençons](https://en.wiktionary.org/wiki/commen%C3%A7ons) |
| je reviens (`v-return`, context) | жё рё-вьэⁿ тут-суи́т | жё рё-вьэⁿ тут-сюи́т | The word «suite» has the same sound as in «nuit», which the app always writes «юи». The card `tout-de-suite` has it right. | [Wiktionnaire: tout de suite](https://fr.wiktionary.org/wiki/tout_de_suite) |
| On est le combien aujourd'hui ? (`on-est-le-combien`, soundRu, also in the breakdown and the context) | о-нэ | оⁿ-нэ | The word «on» stays nasal before a vowel. The small ⁿ is missing. The card's own IPA and English reading have the nasal sound. | [BDL (Québec language office), sound changes in liaison](https://vitrinelinguistique.oqlf.gouv.qc.ca/23545/la-prononciation/liaisons/changements-phoniques-dans-les-liaisons) |
| Je voudrais faire un virement (`je-voudrais-faire-un-virement`, context) | эⁿ вир-маⁿ-тэⁿс-таⁿ-та-нэ́ | эⁿ вир-маⁿ эⁿс-таⁿ-та-нэ́ | French makes no linking sound between a singular noun and the adjective after it. The app's own card `liaison-when` says the same. The card `virement` has it right. | [BDL (Québec language office), forbidden liaisons](https://vitrinelinguistique.oqlf.gouv.qc.ca/index.php?id=23552) |
| Il y a de l'eau qui coule du plafond (`il-y-a-de-leau-qui-coule-du-plafond`, context) | лё коⁿс-та-та-мья́бль | лё коⁿс-та а-мья́бль | French makes no linking sound between a singular noun and the adjective after it. The app's own card `liaison-when` says the same. The card `accident` has it right. | [BDL (Québec language office), forbidden liaisons](https://vitrinelinguistique.oqlf.gouv.qc.ca/index.php?id=23552) |
| Où est-ce que je paie les factures ? (`ou-est-ce-que-je-paie-les-factures`, context) | лё прэ-лэв-маⁿ-то-то-ма-ти́к | лё прэ-лэв-маⁿ о-то-ма-ти́к | French makes no linking sound between a singular noun and the adjective after it. The app's own card `liaison-when` says the same.  | [BDL (Québec language office), forbidden liaisons](https://vitrinelinguistique.oqlf.gouv.qc.ca/index.php?id=23552) |
| le rendez-vous (`rendez-vous`, context) | В разговоре — {{un rdv\| | В сообщениях и записках пишут {{un rdv\| | «rdv» is a written abbreviation, used in texts and notes. In conversation people say the full word «rendez-vous». | [Wiktionnaire: rdv](https://fr.wiktionary.org/wiki/rdv) |
| bon / bonne (`not-nasal`, exceptions) | В начале слова {{emm-\|аⁿм}} и {{enn-\|аⁿн}} остаются носовыми | В начале слова {{emm-\|аⁿм}} и {{enn-\|аⁿн}} часто остаются носовыми (но {{ennemi\|эн-ми́\|враг}} — без носового звука) | The rule is stated without exceptions, but the common word «ennemi» (enemy) starts with a plain «эн». | [Wiktionnaire: ennemi](https://fr.wiktionary.org/wiki/ennemi) |
| -s / -x (`plural-silent`, rule) | Множественное число слышно только в артикле | Обычно множественное число слышно только в артикле | The card's own example does not fit. In «le cheval» / «les chevaux» the noun itself changes its sound («шё-ва́ль» / «шё-во́»). The English line on the card says the same thing and needs the same fix. | [Wiktionary: cheval](https://en.wiktionary.org/wiki/cheval) |
| p'tit (`dropped-e`, rule) | {{t'es\|тэ\|ты}} | {{t'es\|тэ\|ты (есть)}} | «t'es» is short for «tu es» (you are), not just «ты». The full form right before it is translated correctly as «ты есть». | [Wiktionary: t'es](https://en.wiktionary.org/wiki/t%27es) |

### Unsure: ask a native speaker

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| Je voudrais faire un virement (`je-voudrais-faire-un-virement`, context) | {{l'IBAN\|ли-ба́ⁿ\| | {{l'IBAN\|ли-ба́н\| | Wiktionnaire gives only a plain «н» at the end. A nasal ending may also be in use. A native speaker should decide. | [Wiktionnaire: IBAN](https://fr.wiktionary.org/wiki/IBAN) |

### Repeated mistakes (script count over the whole language)

| Problem | Cards | Which |
|---|---|---|
| A linking «т» is written between a singular noun and the next adjective, where French has none | 5 of 1423 cards | `je-voudrais-faire-un-virement`, `il-y-a-de-leau-qui-coule-du-plafond`, `ou-est-ce-que-je-paie-les-factures`, `il-y-a-eu-un-accident`, `pret-loan` |
| The nasal sign ⁿ is missing in the Russian reading of «on» before a vowel | 3 of 1423 cards | `on-est-le-combien`, `rule-dates`, `on-we` |

### Confirmed mistakes noticed outside the sample

| Card | Now | Should be | Why | Source |
|---|---|---|---|---|
| Il y a eu un accident (`il-y-a-eu-un-accident`, context) | лё коⁿс-та-та-мья́бль | лё коⁿс-та а-мья́бль | French makes no linking sound between a singular noun and the adjective after it. The app's own card `liaison-when` says the same.  | [BDL (Québec language office), forbidden liaisons](https://vitrinelinguistique.oqlf.gouv.qc.ca/index.php?id=23552) |
| le prêt (`pret-loan`, context) | эⁿ прэ-ти-мо-би-льэ́ | эⁿ прэ и-мо-би-льэ́ | French makes no linking sound between a singular noun and the adjective after it. The app's own card `liaison-when` says the same.  | [BDL (Québec language office), forbidden liaisons](https://vitrinelinguistique.oqlf.gouv.qc.ca/index.php?id=23552) |
| Dates: le + number + month (`rule-dates`, rule) | о-нэ лё коⁿ-бьэ́ⁿ | оⁿ-нэ лё коⁿ-бьэ́ⁿ | «on» stays nasal before a vowel. The card `date` has it right. | [BDL (Québec language office), sound changes in liaison](https://vitrinelinguistique.oqlf.gouv.qc.ca/23545/la-prononciation/liaisons/changements-phoniques-dans-les-liaisons) |
| on (`on-we`, context) | о-ни-ва́ | оⁿ-ни-ва́ | «on» stays nasal before a vowel. The card `verbs-how-vous` has it right. | [BDL (Québec language office), sound changes in liaison](https://vitrinelinguistique.oqlf.gouv.qc.ca/23545/la-prononciation/liaisons/changements-phoniques-dans-les-liaisons) |
| prochaine station (`prochaine-station`, context) | про-шэⁿ-на-рэ́ | про-шэ-на-рэ́ | Adjectives in -ain lose the nasal sound when they link to the next noun: «prochain arrêt» sounds like «prochaine arrêt». | [BDL (Québec language office), sound changes in liaison](https://vitrinelinguistique.oqlf.gouv.qc.ca/23545/la-prononciation/liaisons/changements-phoniques-dans-les-liaisons) |

### Doubts on the cards that a source now settles

- `v-wash`: This same doubt is on all 57 verb cards. The spelling of all their forms was compared with Wiktionary by script. The only wrong form is «nous commencons» on `v-begin`. (Wiktionary verb tables, via kaikki.org)

### Could not verify

- Most phrases have no dictionary entry of their own. I checked them word by word and by my own knowledge, not against a source for the whole phrase.
- The readings of the verb forms (IPA and both sound-alikes) were compared with each other and read through. They were not compared with a dictionary form by form.
- Some everyday-life notes were not looked up: few stray dogs in France, not refilling a glass that still has wine, ibuprofen sold only in pharmacies, fire brigade number 18, doctor bookings on Doctolib.
- The note that Comté is the most popular cheese in France depends on the measure. It does well in opinion polls, but Emmental leads in sales. I did not count it as a mistake.
- IPA for «un» is written two ways: [œ̃] on 19 cards and [ɛ̃] on others. Both are correct French, so this is not counted as a mistake.
- I did not listen to any audio.
