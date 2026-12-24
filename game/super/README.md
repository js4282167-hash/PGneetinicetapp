# Super Test question bank

The app opens two full papers every Saturday and Sunday: INI-CET (200 questions, 4 sections of 50, 45 minutes each, +1 and −1/3) and NEET PG (180 questions, 5 sections of 36, 42 minutes each, +4 and −1). `../super.js` holds these numbers in `XM`.

`make.js` checks every file here and writes `www/super.json`. The web app and the phone apps download that file, so new questions reach everyone without a new app version.

## Files
- `YYYY-MM-x.txt`: cases. `subject|question|right|wrong|wrong|wrong|why|PubMed ID`
- `img-YYYY-MM-x.txt`: picture questions. The same, with the picture name in front.
- `sources.txt`: `PubMed ID|title|journal|year` for sources that are not already in the app
- `pictures.txt`: `name|caption|authors|journal|year|PMC ID|licence path|width|height`, with the picture in `www/fig/name.jpg`
- `retired.txt`: `question ID|reason`. An ID is `s` or `i`, the file name without dashes, a dot and the line number.
- `updates.txt`: `date|what changed`, shown in the app. Every update adds a line.

Never delete or reorder lines in a question file, because the ID is the line number. To correct a question, edit its line. To remove one, add it to `retired.txt`.

## Weekly update
1. Check the official patterns: natboard.edu.in for NEET PG, aiimsexams.ac.in for INI-CET. If a bulletin has changed the numbers, change `XM`.
2. Look for guideline changes since the last date in `updates.txt`: national programmes (TB, malaria, HIV, immunisation), WHO, and the main specialty bodies. Correct or retire every question a change affects.
3. Look at which topics recent NEET PG and INI-CET papers favoured, from public analyses. Use topics only. Never copy recalled or paid questions.
4. Add about 200 new cases in a new file, spread by `MIXS` in `../super.js`, and about 20 picture questions. Both papers use 380 questions a weekend, so this keeps repeats away. Pick topics and angles that no earlier file has: search the older files first. Prefer two-step questions: a case, then the next step, mechanism or complication.
5. Every question needs one clearly best answer, four different options of similar length and a source that supports it, checked on PubMed. If the source cannot be checked, leave the question out.
6. Pictures come only from open-access articles under CC BY or CC0. Look at each one: the answer must not be written on it, and no patient may be recognisable, and no name, birth date or hospital number may be visible. Skip pictures that the caption says were taken from elsewhere by permission.
7. Read every new question again as an examiner and fix or drop the doubtful ones.
8. Add a line to `updates.txt`, run `sh ../build.sh`, commit and push to `main`.

## Updates tab
`news.txt` holds the cards of the Updates tab: `date|subject|headline|before|now|exam point|source|link`. Look for new guidelines and treatments every week and add a line for each one that matters for NEET PG or INI-CET, at the end of the file. Only write what the source says, link the official page or the PubMed record, and never change the order of lines. When a change makes a card wrong, correct that card.
