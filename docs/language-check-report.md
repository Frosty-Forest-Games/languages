# Accuracy check: every language except Georgian

This is a report only: no card, language doc or audio file was changed. Georgian has its own report, `docs/georgian-check-report.md`.

**What was checked:** a random sample picked by a script: up to 40 words, 20 verbs (with every row of their Forms tables), 30 phrases and 20 reading cards per language. For Armenian also all letter cards; for English 60 words and 30 phrases. "About me" was left out.

- **CONFIRMED**: a source supports the finding, and it is named.
- **UNSURE**: no source settles it. Ask a native speaker.

> **Not finished yet.** Still to do: Polish, Spanish, English, German, Dutch, Portuguese, Swedish, Norwegian Bokmål, Danish, Turkish, Armenian.

## Summary

| Language | Cards checked | Cards with confirmed mistakes | Cards I'm unsure about | Full check recommended? |
|---|---|---|---|---|
| French | 110 | 10 | 0 | Only part |
| **Total** | **110** | **10** | **0** | |

A card with both kinds of finding is counted once, under confirmed.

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
