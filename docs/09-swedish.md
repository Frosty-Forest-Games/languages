# 🇸🇪 Swedish: Content Specification

> Read `00-APP-PLAN.md` first. This file covers only what is specific to Swedish.
> Swedish, Norwegian and Danish are closely related. See the **🔗 Sister languages** feature
> (master plan §13), which links the same word across the three.

**Sections:** 🗣 Reading · 📖 Words · 💬 Phrases
**Card fields:** the standard card (master plan §4.1). **Nouns show en / ett**, the definite form
and the plural (for example "en bil, bilen, bilar"). `context` is in Russian.
**Pitch accent:** add a field `accent: 1 | 2` to words where it matters. See below.

Variant: standard Central Swedish (Stockholm). Finland-Swedish and southern (Skåne)
pronunciation get notes only.

---

## 1. Pronunciation conventions

| Spelling | IPA | EN | RU |
|---|---|---|---|
| å | oː / ɔ | oh / o | о |
| ä | ɛː / ɛ | e (bed) | э |
| ö | øː / œ | "e" with rounded lips | ё (без «й») |
| u | ʉː / ɵ | a unique sound: "ee" with tight rounded lips | ю (очень округлённое) |
| o | uː (often) / ɔ, sometimes short ʊ | oo / o | у (часто) / о |
| y | yː / ʏ | rounded "ee": long ÜÜ, short Ü | ю (без «й»): долгий «юю», краткий «ю» |
| **sj-sound:** sj, skj, stj, sk + soft vowel, -tion, sh in loanwords | ɧ | a breathy "hw-sh", unique to Swedish | хш (средний звук, «выдох со свистом») |
| **tj-sound:** tj, kj, k + soft vowel (e, i, y, ä, ö) | ɕ | soft sh | щь (мягкое) |
| g + soft vowel; dj, gj, hj, lj at the start | j | y | й |
| rs | ʂ | sh, no r before it | ш, без «р» перед ним |
| rt / rd / rn / rl | ʈ ɖ ɳ ɭ | t / d / n / l, tongue curled back | т / д / н / л (ретрофлексные) |
| long vowel vs short | ː | written CAPS + doubled letter, e.g. "VAAH-ken" | долгую гласную удвоить: «ваа́-кен» |

**Easy to get wrong:**
- **kort** is two words: the noun "kort" (card) is /kʊʈ/ («кут», "koot"; ett kort, kortet «ку́-тэт»), the
  adjective "kort" (short) is /kɔʈ/ («кот», "kot"). Never give one reading for both meanings.
- **Long y is yː, short y is ʏ.** Never write ʏː: menyn is /mɛˈnyːn/, «мэ-нюю́н».
- **rs = ʂ alone,** also inside a word: ursäkta is /ˈʉː.ʂɛk.ta/, «юю́-шэк-та», not «юю́р-шэк-та».
  The a in Lars is long: /lɑːʂ/, «лааш».
- **varsågod** has two stresses: /ˈvɑː.ʂɔˈɡuː/, «ваа́-шо-гуу́». The final d is optional.

**Soft vowels** = e, i, y, ä, ö. **Hard vowels** = a, o, u, å. The soft/hard rule decides how k, g, sk are read.

**Pitch accent (the "Swedish melody"):** some word pairs differ only in tone. For example,
anden (accent 1, "the duck") vs anden (accent 2, "the spirit"), and tomten (the plot / Santa).
Mark accent 2 words with ♪ in `soundEn` / `soundRu`, and explain it in the Reading section.

---

## 2. 🗣 Reading section
1. **å · ä · ö**, and u / y / o (the tricky Swedish vowels)
2. **Hard vs soft vowels:** the master rule for k, g, sk
3. **The sj-sound** (sju, skjorta, stjärna, sked, station)
4. **The tj-sound** (tjugo, kjol, kök, kyrka)
5. **g / k before soft vowels** (göra, ge, köpa vs kallt); **kille** is an exception with a hard k
   (a Swedish dialect word, not a loanword)
6. **Silent letters at the start:** dj, gj, hj, lj → j (djur, gjorde, hjälp, ljus)
7. **Retroflex combinations:** rs, rt, rd, rn, rl (Lars, kort, bord, barn)
8. **Long vs short vowels:** a single consonant after the vowel = long; a double consonant = short (tak / tack, vit / vitt)
9. **Pitch accent:** accent 1 vs accent 2, with minimal pairs
10. **Common irregular words:** och ("ok"), det ("de"), jag ("ya"), mig / dig / sig ("may / day / say"), de / dem ("dom")

---

## 3. Words: Swedish specifics

### Learn First sub-decks
1. **Politeness and basics:** hej, hej hej, hejdå, god morgon, tack (and tack så mycket),
   ja, nej, okej, and:
   - **jo:** "yes" in answer to a negative question ("Kommer du inte?" – "Jo!"). Explain it.
   - **ursäkta:** excuse me (attention, getting past)
   - **förlåt:** sorry, a real apology; also "förlåt?" = pardon?
   - **varsågod:** here you are / please help yourself / you're welcome
   - **There's no real "please" word.** Swedes use tack, "skulle jag kunna…", and kan du…?
     Explain this.
   - **du** is used with almost everyone, including strangers and bosses. "Ni" as a polite
     singular is rare.
2. **Signs:** ingång, utgång, nödutgång, öppet, stängt, tryck, dra, toalett / WC, herrar /
   damer, apotek, kassa, station, spår, hållplats, infart / utfart, förbjudet, rökning förbjuden,
   varning, rea, nummerlapp (the queue ticket system)
3. **Directions:** vänster, höger, rakt fram, tillbaka, här, där, upp, ner, nära, långt
4. **Question words and little words:** vad, var, när, hur mycket, vem, varför, det här, det där,
   jag, du, och, men, inte
5. **Essential verbs and needs:** jag vill ha, jag skulle vilja ha (polite), jag har, jag behöver,
   jag förstår (inte), prata, betala, kan, plus vatten, pengar, kort (Sweden is nearly cashless),
   kontanter, notan

### Numbers: rule cards
- Regular: tjugoett, trettiotvå… (tens before units, unlike German)
- Pronunciation shortcuts: tjugo → "shoo-goo" (in speech also «щюю́-гэ», never «гю»), trettio → "TRET-tee", fyrtio → "FUR-tee", sju ("hwoo" with the sj-sound)
- en / ett for "one" (depends on the noun)
- Decimal comma; prices in kronor ("kr"), with spaces in thousands (1 000)

### Time: notes
- **"halv tre" = 2:30**, like German and Dutch
- kvart över / kvart i; week numbers ("vecka 32") are used constantly

### Grammar notes
- en / ett; the definite article is a suffix (bil → bilen); plurals in five groups
- Verbs don't change with the person (jag är, du är, hon är), which is easy

### 🎭 Culture
Fika, lagom, allemansrätten, midsommar, Lucia, kräftskiva, fredagsmys, Systembolaget. Food:
köttbullar, kanelbulle, sill, smörgåstårta, knäckebröd, surströmming, semla…

---

## 4. Phrases: Learn First examples
- Hej / Hi · Tack / Thanks · Jag förstår inte / I don't understand
- Vad kostar det? / How much is it?
- Kan jag få notan? / Can I have the bill?
- Var ligger…? / Var är…? / Where is…?
- Pratar du engelska / ryska?
- Hjälp!, Kan jag betala med kort?, Långsammare, tack, Kan du upprepa?

## 5. Audio
Azure sv-SE. Verify with the voice test (see `05b-spanish-audio.md`) that the sj-sound, the
retroflexes and the pitch accent come through. Test words: sju, sjuksköterska, tjugo, barn,
anden / anden.

## Decisions made while building (Phase 13)

- **Readings come from hand-written IPA,** not from the spelling: Swedish spelling hides too much
  (o is u or o, k/g/sk change before soft vowels, long or short vowels, retroflexes). Each word's IPA
  is written with syllables and stress, then turned into `soundEn` / `soundRu` by one script, so the
  conventions in §1 stay the same everywhere. Long vowels are doubled ("ваа́-кен", "VAA-ken");
  retroflexes are written as plain т / д / н / л; ɧ is «хш», ɕ is «щ».
- **Pitch accent ♪ is marked only where it decides the meaning** (the Reading tip with anden / anden
  and tomten), not on every word: marking every accent-2 word reliably needs a dictionary, and a
  wrong ♪ would teach the wrong melody. Cards can carry `"accent": 1 | 2` for later. A native speaker
  should check the melody in the audio (speech-to-text can't hear it).
- **Nouns show their forms** (`"forms"`: en/ett form, "the …", plural), shown on the full card under
  "Forms". Each form has its reading and meaning, like every foreign word.
- **Numbers:** the tens use the everyday reading ("трэ́-ти" for trettio, not "трэ́т-тиу"); a rule card
  explains it. Numbers under a million are written as one word (tjugoett, tvåhundrafemtio).
  "och" is read [ɔk], as people say it.
- **Prices** are said "X kronor och Y öre" ("en krona" for 1), shown as "12,50 kr" in Number practice.
- **Voice test** (Sofie and Mattias): sju, sjuksköterska, tjugo, barn and "Anden flyger. Anden i
  flaskan." were all heard correctly by speech-to-text.
- **🔗 Sister languages** came after Norwegian and Danish (Dec 2026): Swedish cards are linked to
  theirs through `concept` (plan §13).
