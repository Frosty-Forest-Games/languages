# Georgian accuracy check: report

Checked on 24 December 2026. The check itself changed no card, doc or audio file.

> **Fixed afterwards, on the same day:** findings 3, 4 and 5 (ხაჭაპური, შქმერული, მახსოვს) and the four small slips in `romel-saatze-ikhsneba`, `badrijani-nigvzit`, `diakh` and `ukatsravad` (only the missing "h").
> **Still open:** all stress marks (findings 1 and 2, and the 7 cards in "Repeated mistakes"), the stress rule in `docs/01-georgian.md`, and everything marked UNSURE.
> The text below shows the cards as they were before the fixes.

**What was checked:** all 33 letter cards, plus 40 words, 20 verbs (all 360 forms) and 30 phrases picked at random by a script, spread across the categories. "About me" was left out.

**How sure each finding is**
- **CONFIRMED**: a source supports it, and the source is named.
- **UNSURE**: no source settles it. Ask a native speaker.

## Summary

| | Cards checked | Cards with a confirmed mistake | Cards I'm unsure about |
|---|---|---|---|
| Letters | 33 | 3 | 0 |
| Words | 40 | 1 | 1 |
| Verbs | 20 | 1 | 1 |
| Phrases | 30 | 0 | 0 |
| **Total** | **123** | **5** | **2** |

You were right about გამარჯობა: the stress on the card is wrong. The same problem is on 7 Georgian cards in all.

Scripts that ran over all 1380 Georgian cards also found a few mistakes outside the sample. They are listed separately below and are not in this table.

## Findings in the checked cards

### 1. Letter გ (gan): stress in the example გამარჯობა. CONFIRMED
- **Now:** га-мар-джо́-ба (stress on the second-to-last syllable)
- **Should be:** га́-мар-джо-ба, following the app's own first-syllable rule
- **Why:** see "The stress rule" below.
- **Source:** Borise 2021 and Borise 2019

### 2. Letter უ (un): stress in the example უკაცრავად. CONFIRMED
- **Now:** у-к'ац-ра́-вад
- **Should be:** у́-к'ац-ра-вад
- **Why and source:** the same as finding 1.

### 3. Letter ხ (khan): the example ხაჭაპური is read with the wrong "p". CONFIRMED
- **Now:** /χɑt͡ʃʼɑpʰuri/ and ха́-ч'а-пу-ри
- **Should be:** /χɑt͡ʃʼɑpʼuri/ and ха́-ч'а-п'у-ри
- **Why:** the word is written with პ (the popped p'), not ფ (the p with a puff of air). It contains პური, "bread". The separate word card for ხაჭაპური already has it right.
- **Source:** [Wiktionary, ხაჭაპური](https://en.wiktionary.org/wiki/ხაჭაპური) (from ხაჭო "curds" + პური "bread"), and the letter table in `docs/01-georgian.md`

### 4. Word შქმერული (`shkmeruli`): the Russian says cream, the English says milk. CONFIRMED
- **Now:** "chicken in garlic and **milk** sauce" / «курица в чесночно-**сливочном** соусе»
- **Should be:** «курица в чесночно-**молочном** соусе»
- **Why:** the two translations don't match each other. Russian Wikipedia describes a milk and garlic sauce, and mentions light cream only as a substitute.
- **Source:** [Russian Wikipedia, Шкмерули](https://ru.wikipedia.org/wiki/Шкмерули)

### 5. Verb მახსოვს "I remember" (`v-remember`): the noun belongs to a different verb. CONFIRMED
- **Now:** დამახსოვრება, "memorising; to remember / запоминание; помнить"
- **Should be:** ხსოვნა, "remembering; to remember / память; помнить"
- **Why:** დამახსოვრება comes from დაიმახსოვრებს, "to memorise" (запомнить). The noun of ახსოვს, "to remember" (помнить), is ხსოვნა. All 18 forms on the card are fine.
- **Source:** Wiktionary, [ახსოვს](https://en.wiktionary.org/wiki/ახსოვს), [ხსოვნა](https://en.wiktionary.org/wiki/ხსოვნა) and [დამახსოვრება](https://en.wiktionary.org/wiki/დამახსოვრება)

### 6. Verb ვრბივარ "I run" (`v-run`): Russian for the past tense. UNSURE
- **Now:** ვირბინე = "I ran / я бегал(а)", and the same in all six rows
- **Perhaps:** «я побегал(а)» or «я пробежал(а)»
- **Why:** this Georgian past describes a completed run, while «бегал» describes running in general. The app's other verbs of this kind use a completed Russian past (for example «я поработал(а)»).
- **Ask:** what does ვირბინე sound like: "I ran for a while", "I ran the distance", or "I used to run"?

### 7. Word ურიკა "Shopping trolley" (`urika`). UNSURE
- **Now:** "Shopping trolley / Тележка"
- **Why:** Wiktionary gives only "hand truck" (a cart for moving goods). I found no source for the supermarket meaning.
- **Ask:** is ურიკა what people call the trolley in a supermarket?

## The stress rule

**What the sources say**
- Georgian stress is very weak, and native speakers don't agree on where it falls ([Borise 2021, University of Göttingen](https://spw.uni-goettingen.de/projects/lacim/doc/GEO-PHO-003.pdf)).
- **Words of 2 or 3 syllables:** the grammars listed there generally put it on the **first** syllable.
- **Words of 4 or more syllables:** they disagree. Older grammars (Dirr, Janašvili, Akhvlediani) say third from the end. Tschenkeli says often the first. Aronson allows both.
- **Measurements of real speech** support the **first** syllable in general ([Borise 2019](https://glowlinguistics.org/42/wp-content/uploads/sites/4/2019/03/Borise_GLOW2019.pdf)). Some earlier writers also heard stress on the second- or third-to-last syllable. She explains that as sentence melody, not stress.

**What this means for გამარჯობა**

| Version | Verdict |
|---|---|
| gah-mahr-**JOH**-bah (now) | Not supported by any of the grammars above or by the measurements. A travel blog uses it, but that contradicts the blog's own stress rule. |
| gah-**MAHR**-joh-bah (your guess) | Matches the older grammars. |
| **GAH**-mahr-joh-bah | Matches the measurements and the app's own rule. **My recommendation.** |

**Is the rule in `docs/01-georgian.md` wrong?** No. "Mark the first syllable" is the best-supported simple rule. Two things need fixing:
1. The exception for "a few early cards (გამარჯობა, უკაცრავად)" that follow phrasebooks should go. Those are the wrong cards.
2. It should say that sources disagree about words of 4 or more syllables. 609 of the 1380 cards contain such a word. Their first-syllable marks are not mistakes.

## Repeated mistakes, counted by script

Your message was cut off at "how many Georgian…". I took it to mean "how many Georgian cards have each mistake". The scripts covered all 1380 cards outside "About me".

| Mistake | Cards | Which |
|---|---|---|
| Stress not on the first syllable in გამარჯობა, უკაცრავად or გაგიმარჯოს | **7** | `letter-gan`, `letter-un`, `tip-one-letter-one-sound`, `gamarjoba`, `gagimarjos`, `ukatsravad`, `bodishi` |
| of these, გაგიმარჯოს stressed on the **last** syllable (gah-gee-mahr-JOHS), which no source supports | 2 | `gagimarjos`, `gamarjoba` (in its note) |
| ხაჭაპური read with the wrong "p" | 1 | `letter-khan` (the other 5 cards with this word are right) |
| Noun taken from a different verb | 1 of 55 verbs | `v-remember` (one more is UNSURE, see below) |

Correct versions for the stress cards:

| Word | English sound-alike | Russian sound-alike |
|---|---|---|
| გამარჯობა | GAH-mahr-joh-bah | га́-мар-джо-ба |
| უკაცრავად | OO-k'ahts-rah-vahd | у́-к'ац-ра-вад |
| გაგიმარჯოს | GAH-gee-mahr-johs | га́-ги-мар-джос |

## Mistakes found outside the sample

| Card | Now | Should be | Status |
|---|---|---|---|
| `romel-saatze-ikhsneba` | IPA /ixsnɛbɑ/ | /iχsnɛbɑ/, the sign used for ხ everywhere else | CONFIRMED (letter table in `docs/01-georgian.md`) |
| `badrijani-nigvzit` | an ordinary "g" in the IPA | the IPA sign "ɡ"; looks almost the same | CONFIRMED (same table) |
| `diakh` | DEE-akh | DEE-ahkh, as "a" is written elsewhere | CONFIRMED (the app's own spelling) |
| `ukatsravad` | k'ats | k'ahts, same reason | CONFIRMED (the app's own spelling) |
| `mesmis` (მესმის) | noun გაგება = "to understand; to hear" | perhaps only "to understand" | UNSURE: Wiktionary links გაგება to a different verb and says nothing about hearing |

## What was checked and is fine

- **Letters:** the names, sounds and order of all 33 match [Wikipedia's table of Georgian scripts](https://en.wikipedia.org/wiki/Georgian_scripts). Both church scripts show the right letter on every card, and so do the print variants of ტ, წ and ჯ. The cards show **no handwritten or capital forms**, so there was nothing to check there.
- **Pronunciation:** a script compared 847 readings with the Georgian spelling. Only ხაჭაპური (finding 3) was wrong. The English and Russian sound-alikes stress the same syllable every time.
- **Phrases:** the Georgian, both translations and the word-by-word breakdowns agree in all 30. Many of the single words are in Wiktionary. The full sentences were checked only by me.
- **Notes:** I found no wrong facts. Wiktionary supports the origins of საელჩო, სამშაბათი and ცისფერი, and the polite and informal labels of დიახ and კი fit it too. Notes about origins that Wiktionary doesn't cover, such as ქვედაბოლო, rest on my own knowledge.

### Verb forms: how well each one is supported

I wrote out all 360 forms myself before looking at the cards, and **all 360 matched**. Then I looked for them in outside sources:

- **276** are in Wiktionary or in the UniMorph database of verb forms.
- **68** more were only found as words in Georgian Wikipedia or film subtitles. That shows the word exists, not that the person and tense are right.
- **16** were not found. They match my own knowledge only.

| Verb | In a dictionary or database | Only seen in texts | Not found |
|---|---|---|---|
| ვდგავარ I am standing | 9 | 8 | 1 |
| ვზივარ I am sitting | 9 | 7 | 2 |
| მიყვარს I love | 18 | 0 | 0 |
| ვეხმარები I help | 18 | 0 | 0 |
| მახსოვს I remember | 12 | 4 | 2 |
| ვუსმენ I listen (to) | 18 | 0 | 0 |
| ვამბობ I say | 5 | 13 | 0 |
| ვრეცხავ I wash | 18 | 0 | 0 |
| ხელს ვაწერ I sign | 7 | 7 | 4 |
| ვიღებ I take | 18 | 0 | 0 |
| მაქვს I have | 18 | 0 | 0 |
| ვრბივარ I run | 12 | 2 | 4 |
| ვიცი I know | 12 | 6 | 0 |
| ვგზავნი I send | 18 | 0 | 0 |
| მჭირდება I need | 12 | 5 | 1 |
| ვფიქრობ I think | 18 | 0 | 0 |
| ვეძებ I look for | 0 | 16 | 2 |
| ვმუშაობ I work | 18 | 0 | 0 |
| ვწერ I write | 18 | 0 | 0 |
| ჩამოვდივარ I arrive | 18 | 0 | 0 |

## For a native speaker

1. Findings 6 and 7, and გაგება on the `mesmis` card.
2. The stress in გამარჯობა: does GAH-mahr-joh-bah sound natural?
3. The verb forms I could not find anywhere:

- **v-stand**: იდგებით
- **v-sit**: დავსხდებით, დასხდებით
- **v-remember**: გემახსოვრება, გვემახსოვრება
- **v-sign**: ხელს მოაწერ, ხელს მოვაწერთ, ხელს მოაწერთ, ხელს მოაწერენ
- **v-run**: ვრბივარ, რბიხარ, ვრბივართ, რბიხართ
- **mchirdeba**: დაგჭირდათ
- **v-look-for**: მოძებნი, მოვძებნით

**Doubts on the cards that can now be closed**
- `mchirdeba`: the noun დაჭირვება is right (Wiktionary, დასჭირდება).
- `v-love`, `v-remember`, `makvs`: the past forms მიყვარდა, მახსოვდა and მქონდა are right (UniMorph).
- `v-sit`: დასხდნენ, "they sat down", is right (Wiktionary).

## Limits of this check

- It is a sample: 123 of 1380 cards. Mistakes that a script can't see may remain in the others.
- Wiktionary has no entry for some words, including გამორთვა, ფხალი and ქვედაბოლო. For those I relied on my own knowledge.
- The audio was not listened to.
