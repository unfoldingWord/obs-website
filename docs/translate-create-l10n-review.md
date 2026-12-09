# Translate/Create localization: points for native review

## es
- 'cuadro' for 'frame' is new to the es files (the other es files only use 'ilustración' for the pictures). It is consistent within these two files, but a native reviewer should confirm it is the term OBS translators use. 'escena' is the main alternative.
- 'Palabras de Traducción' and 'Academia de Traducción' first appear in these files. A reviewer should confirm they match unfoldingWord's official Spanish names for Translation Words and Translation Academy.
- 'Toca Plantillas' and 'el modo Traducir' assume the Spanish labels in the translationCore and translationCore Mobile apps. I could not check these against the apps.
- create files.items 'Material de capacitación' for 'Training material' was reused from the old file. Its seventh item, 'Material de enseñanza', was dropped to match English, which is correct.
- File sizes keep a decimal point ('7.2 GB', '1.2–1.7 GB'), as the old es file did. Some Spanish readers expect a decimal comma.

## fr
- The French translationCore Mobile interface may not label its buttons 'Modèles' (Templates) and 'mode Traduction' (Translate mode). These are unverified guesses that should be checked against the actual app.
- 'image' is used for 'frame' throughout ('image par image'), while story.json uses 'illustration {n}' for the frame number. A native reviewer may prefer 'passage' or 'section' for frame across the site.
- Translation Words and Translation Academy appear in French for the first time as 'Mots de traduction' and 'Académie de traduction'. These should be checked against any official unfoldingWord French naming.
- The site mixes terms that were already inconsistent before this change: 'histoires' vs 'récits' (faq.json), and 'Églises' (translate, hub, faq) vs 'églises' (home, why-obs).
- Most fr files use plain spaces before ? : and inside « », while why-obs.json uses non-breaking spaces. This is left as is to match the majority.

## hi
- फ़्रेम (frame) is a loanword with no earlier use in the hi files. A native reviewer may prefer a different word.
- The terms अनुवाद शब्द and अनुवाद अकादमी appear for the first time and have no earlier hi form. They should be confirmed against the hi translation resources, if any exist.
- The step text 'Templates पर टैप करें' is left in English because it names a button in the app. It should be updated if the translationCore Mobile app is localized into Hindi.
- faq.json uses टीम and मसौदा, while these pages use दल and प्रारूप, matching home.json and the old translate/create files. This inconsistency already existed across files.
- The app terms प्रोजेक्ट, टेम्पलेट and अनुवाद मोड are loanwords or calques. They should match the app UI if it has Hindi labels.

## ru
- 'frame' is now «фрагмент». No ru file outside translate and create used a word for it before, so it is new terminology. «кадр» is the other option.
- «Шаблоны» is a guess at the translationCore Mobile button label. Check it against the Russian app interface, if there is one.
- Translation Words is «слова для перевода» and Translation Academy is «Академия перевода». Both are new in ru and were built on the existing «заметки/вопросы для перевода» pattern. Check them against any official Russian names that unfoldingWord uses.
- «благовестия и ученичества» in more.shareBody keeps the old translate.json wording. faq.json and hub.json say «евангелизации и наставления в вере», so a native reader may want one phrase used everywhere.
- create files.items[3] and [4] titles still say «Все иллюстрации, крупные/мелкие», and the new descriptions also start with «Иллюстрации…». The repetition is small but noticeable.

## ar
- The caption now says left/right literally. This assumes the screenshot shows the app's English, left-to-right interface. If an Arabic right-to-left screenshot is ever used, the sides should be swapped.
- "كلمات الترجمة" (Translation Words) and "أكاديمية الترجمة" (Translation Academy) were made up for this page; no other ar file uses them. A native Arabic Bible-translation reviewer should confirm them, and whether any existing Arabic unfoldingWord materials use other terms.
- "مقطع" now means both a recording segment (translate page) and a video clip (create page). This is acceptable in context, but a native reader may prefer a different word for one of them.
- Hero title "انقل Open Bible Stories إلى لغتك" ("move/carry Open Bible Stories into your language"): I kept the verb "انقل". A native reader might prefer "أوصِل" ("bring/deliver") or a rewording such as "قدّم … بلغتك" ("present … in your language").
- "Translate mode" became "وضع الترجمة". If translationCore's Arabic interface labels this mode differently, the caption should use that label.

## zh
- desktop.shotAlt calls Story 1 “创世”. I could not check this against the real zh OBS title for Story 1. zh story.json uses 创造 for the same idea, so a native reader should confirm which word fits.
- frame -> 画面 is new terminology for zh. zh story.json calls frame images 插图 {n}. 画面 reads well, but a native reader should confirm it.
- Translation Words -> 翻译词汇 and Translation Academy -> 翻译学院 appear nowhere else in the zh files. Please confirm they match whatever zh names unfoldingWord uses for these resources.
- 'reference line' -> 经文出处行: understandable, but it is a coined phrase.
- 'Translate mode' in desktop.caption -> 翻译模式: this should match the label in the translationCore zh interface, if one exists.

## sw
- 'Maneno ya Tafsiri' (Translation Words) and 'Chuo cha Tafsiri' (Translation Academy) appear in the sw files for the first time. Neither name has been checked against what unfoldingWord's published Swahili resources call them.
- 'Hamisha' for Export (translate desktop step 5, create tools.desktopBody) is the usual software-menu term, but its everyday meaning is 'move/transfer'. A native reader should confirm it is clear here.
- Mobile step 1 leaves the button label 'Templates' in English ('Gusa Templates…'). This is only correct if translationCore Mobile shows that label in English.
- 'fremu' (frame) is a new loanword in the sw files. It is consistent within these two files, but a native reader should confirm it sounds natural to OBS translators. Other options would be 'picha' or 'kipande', but 'kipande' already means a video clip in this file.
- Mixed forms of 'you': the drafting step uses plural 'Andikeni ... kama timu' (you all, write as a team). Every other step uses the singular imperative. This sounds natural for a team, but a reviewer may want it to be consistent.
- Mobile kicker 'Tutaisimulia kwa sauti' and the line 'jamii zinazotumia mapokeo ya mdomo' (oral communities) are reasonable renderings. A native speaker should still check how they read.

## pt
- 'quadro' for 'frame' is a new term. No other pt file uses a word for 'frame', so there was nothing to check it against. It reads fine. A native reviewer may still prefer 'cena'.
- 'Palavras de Tradução' and 'Academia de Tradução' are not used anywhere else in the pt files. They follow the same pattern as the existing 'Notas de Tradução' and 'Perguntas de Tradução', and I believe they match unfoldingWord's Portuguese names, but I have not checked them against an official source.
- 'Modelos' (the Templates button) and 'modo Traduzir' (Translate mode) may not match the labels in the apps. If the translationCore apps show these in English or use other Portuguese words, the text should match the app.
- Sizes keep a decimal point ('7.2 GB', '1.2–1.7 GB'), as the old pt file did. Normal Portuguese would use a comma ('7,2 GB').
- 'Obtenha o translationCore Mobile' is understandable but a little formal. 'Instale o translationCore Mobile' would also work.

## id
- 'bagian' for frame is a new term in the id files. It is clear, but it also means 'part/section' in general. A native reviewer should confirm it is acceptable or choose 'bingkai'.
- 'Ketuk Templat' must match the Indonesian label in translationCore Mobile if the app is localized. I could not check this.
- Translation resource names stay in English, as the old resources.body did. Confirm that Indonesian users know these resources by their English names.
- 'Kami akan menuturkannya' / 'Kami akan menuliskannya' are short kickers. Have a native reader confirm the pair reads naturally on the card UI.

## vi
- 'khung' for 'frame' is a new term. No earlier vi file uses it. A native reviewer familiar with Vietnamese OBS/translationCore usage should confirm it, or choose 'khung hình' or 'đoạn' if that is the established term.
- Inconsistent UI-label handling: the mobile step keeps 'Templates' in English, assuming it is the app's label, while the desktop caption translates 'Translate mode' as 'chế độ Dịch'. Check the actual translationCore and translationCore Mobile UI language and align both.
- 'đội' (team) follows the old translate.json, but faq.json uses 'nhóm' for translation teams. The pages are consistent with each other, but not with the FAQ.
- Translation Words and Translation Academy are left in English, extending the existing vi practice for Translation Notes, Translation Questions and Study Notes. The full names replace English's short 'Notes, Words, and Questions' in step 1. This should be acceptable, but confirm.
- create hero.possibilities: the old 7th item 'Tài liệu giảng dạy' was dropped to match the 6 English items. I verified the item count, not the editorial intent.

## bn
- Frame = 'দৃশ্য' (scene) is new; no earlier bn file translated 'frame'. A native reviewer should confirm it over 'ফ্রেম'. It is used consistently throughout.
- 'অনুবাদ শব্দ' (Translation Words) and 'অনুবাদ একাডেমি' (Translation Academy) are new names. Check them against any Bengali tW/tA branding.
- 'Templates-এ চাপুন' keeps the English button label. Change it if translationCore Mobile has a Bengali UI.
- Digit mix: Bengali digits for story numbers and counts (গল্প ১, ৫০টি), Latin digits for sizes and pixels (2160px, 769 MB), following the old create.json. A native reader may want this made uniform.
- Community = 'সমাজ' (from hub.json). Some Bengali Christian readers may prefer 'সম্প্রদায়'.

## ur
- 'frame' is 'فریم' / 'فریم بہ فریم'. This is understandable for software users, but a native reviewer may prefer 'منظر' for less technical readers.
- Evangelism and discipleship: translate.json uses 'منادی اور شاگردی', carried over from the old translate file. faq.json uses 'بشارت اور شاگردسازی'. Both are valid, but the site is not consistent.
- App button labels 'Translate موڈ' and 'Templates پر ٹیپ کریں' are left in English. That is correct only if the apps have no Urdu interface.
- Digits: create.json uses Latin digits ('تمام 50 کہانیوں', file sizes), as the old create.json did. faq.json uses Urdu digits (۵۰).
- Strings that begin with Latin text (meta.description, 'Templates پر…', CTAs like 'translationCore ڈاؤن لوڈ کریں') have no RLM, while faq.json adds one in a similar spot. This only matters if a container uses dir=auto instead of the page-level rtl.
- 'OBS کی راہنمائی پڑھیں' for 'Read the OBS guide' reads as 'read the OBS guidance'. 'OBS گائیڈ' may be more natural to some readers.
- Changed files: /Users/jesse/Desktop/Claude/obs-website-cf-rebuild-2026/src/i18n/ur/translate.json and /Users/jesse/Desktop/Claude/obs-website-cf-rebuild-2026/src/i18n/ur/create.json

## fa
- I checked every href, product name and key, and they are unchanged. check-locales reports 0 fa errors.
- mobile.steps[0] keeps 'Templates' in English ('روی Templates بزنید'). This is right only if translationCore Mobile shows that button label in English for Persian users. I could not check the app.
- 'frame' is rendered as بخش and a recorded 'segment' as قسمت. Neither was used in the fa files before, so a native reviewer should confirm these choices, along with the new resource names واژه‌های ترجمه and آکادمی ترجمه.
- The page mixes digit systems: Persian digits for story numbers (۱, ۵۰) and Latin digits for sizes (769 MB, 1.2–1.7 GB, 2160px). I followed the old files, but mixed RTL lines such as 'MP4 · هر کدام 1.2–1.7 GB' should get a visual check on the page.
- desktop.caption keeps 'left/right' from English. That is correct if the app's layout stays LTR in screenshots.

## my
- The other agent's term choices still need a native speaker's check. 'frame' is ပုံကွက်, never used in my before. 'segment' and 'clip' share one word, အပိုင်း, so the two may blur. 'template' is written ပုံစံခွက် (template).
- The word for 'story' is split across the locale. translate.json and create.json use ဇာတ်လမ်း, as the old versions did. story.json, hub.json and faq.json use ပုံပြင်. I kept ဇာတ်လမ်း here. Someone should decide on one word for the whole site.
- Digits are also mixed. faq.json and hub.json use Burmese digits (၅၀). The old create.json and translate.json used Latin digits (50, 1–10, 2160px). I kept Latin digits to match the old files.
- Translation Words (ဘာသာပြန်စကားလုံးများ) and Translation Academy (ဘာသာပြန်အကယ်ဒမီ) were translated literally. The locale had never rendered them before.
- 'Discover' is ရှာဖွေရန်, which matches faq.json and ui.json. It also means 'to search', so it may confuse readers next to 'Find resources' (အရင်းအမြစ်များ ရှာရန်).

## nl
- 'frame' is now 'fragment' throughout. No earlier nl file had a word for an OBS frame. A native reviewer should confirm 'fragment' over 'beeld' or 'scène'.
- 'Tik op Sjablonen' assumes the translationCore Mobile interface is in Dutch and labels this button 'Sjablonen'. If the app is in English only, it should say 'Tik op Templates'. The same applies to 'vertaalmodus' in desktop.caption, which stands for the app's 'Translate mode'.
- Both get-the-app buttons say 'Download ...'. That drops the small difference between 'Download' and 'Get' in the English. It is acceptable, but a native reader could pick another word.
- The translation resource names (Translation Notes, Translation Words, Translation Questions, Translation Academy, Study Notes) stay in English, as the old nl resources.body does. Check that this is the intended policy for nl.
- In desktop.body, 'hij werkt offline' uses 'hij' for 'de app'. This is correct colloquial Dutch, but some readers may prefer 'de app werkt offline'.

# Create hero animation labels (create.json hero.story)

The Create hero is now an animation of OBS story 30, frames 1–3, made of paper cut-outs. Its four strings are a screen-reader description (`label`) and the three states of the pause/play button (`pause`, `play`, `replay`). Agents translated them, and an independent review pass checked them. No native speaker has read them yet. Points for a native reader:

- **es / pt / fr / id:** the reviewer changed the last clause from "goes down" to "gets off the boat" (desembarca, débarque, turun dari perahu). pt uses "o povo" for "the people"; "as pessoas" is the more neutral choice.
- **ru:** is "в технике бумажной аппликации" the natural way to say "cut-paper"?
- **sw:** "Sitisha" (pause) and "uhuishaji" (animation) are from common app wording. Check that ordinary readers understand them.
- **vi:** the last clause says Jesus "lên bờ" (goes ashore).
- **hi:** शिष्य (used across the hi files) or चेले?
- **bn:** the reviewer switched the story number to Bengali digits (৩০) to match running text. It mixes tenses: পার হন (cross) next to অপেক্ষা করছে (are waiting).
- **ar:** the label repeats من four times; "مشاهد بالورق المقصوص…" would read more smoothly. The buttons are imperatives (شغّل), like the menu button, but the download buttons use verbal nouns.
- **ur:** the number is 30, not ۳۰, because the ur files mix both. Check یسوع vs عیسیٰ.
- **fa:** the reviewer switched the number to ۳۰. "صحنه‌هایی ساخته‌شده با کاغذ بریده" may be clearer than "صحنه‌هایی با کاغذ بریده".

## translationCore Mobile steps without the template (translate.json mobile, create.json tools.sub)

The public translationCore Mobile release (1.0.1) has no Open Bible Stories template; it is only in tester builds (1.2.2 and later). So the mobile copy now tells teams to make the book themselves: a chapter for each story, a segment for each frame. It notes that a ready-made template is being tested for a coming update. Create's "Translating the stories" line now says only translationCore has the English stories built in.

Changed keys, all 16 locales: `mobile.body`, `mobile.steps[0]` (title and body), `mobile.steps[1].body`, `tools.sub` (middle sentence). When the template ships in a public release, revert these to the template wording (see commit f23affa and earlier for the old strings).

For native readers: check that "being tested for a coming update" does not read as a promise with a date, and that book / chapter / segment / frame use the same words as the app's own interface in your language, where the app is translated.

## Foundations BT framework section (translate.json process, celebrate)

The Translate page's checking and sharing cards (they linked to Notion) are replaced by a section on the Foundations BT framework, with the interactive wheel from foundationsbt.com ("The Six Activities of the Framework"): understand, translate, check, two activities each.

- `process.phases` (step names, step descriptions and the six activities) for es, fr, hi, ru, ar, zh, sw, pt, id and bn are copied from foundationsbt.com's own translations, so the two sites say the same thing. Corrections to them belong on foundationsbt.com first. vi, ur, fa, my and nl are not on foundationsbt.com yet, so those were translated here.
- The step names are drawn inside the wheel, so they should stay short. The font shrinks for long names, but a single word reads best.
- `celebrate.title` gained an exclamation mark, and `celebrate.body` now ends with a "Contact us" link to the contact page instead of the email address.
