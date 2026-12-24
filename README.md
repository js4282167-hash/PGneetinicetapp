# Ward Rush

One web game in `www/`, wrapped for iPhone (`ios/`) and Android (`android/`) with Capacitor 8. App ID: `com.datdamnguy.wardrush`.

## Player IDs
1. Make a free project at supabase.com.
2. Open its SQL Editor, paste all of `server/setup.sql`, and press Run.
3. Copy the project URL and the publishable key (or anon key) into `www/config.js`. Never use the secret or service_role key.
4. Rebuild the apps. Passwords are stored only as bcrypt hashes. A forgotten password can't be reset.

## iPhone without paying Apple
All of these run from the Actions tab of a GitHub repository holding this folder.
- **Web app:** set Settings, Pages, Source to GitHub Actions, then run "Web app". Open the address in Safari, tap Share, then Add to Home Screen. Free GitHub accounts need a public repository for this.
- **Real app:** run "iPhone file" and download `WardRush.ipa`. Install it from a computer with a sideloading tool and your own Apple ID. With a free Apple ID, Apple makes it stop opening after 7 days until you install it again.

## TestFlight

You need a paid Apple Developer Program membership. In App Store Connect, create a new iOS app named Ward Rush with the bundle ID above (register the ID first at developer.apple.com, under Identifiers).

### Without a Mac: GitHub Actions
1. Use this repository. Never commit `wardrush.jks` or `keystore.properties`; `.gitignore` leaves them out.
2. In App Store Connect, open Users and Access, Integrations, and make an App Store Connect API key with the Admin role. Download the `.p8` file.
3. In the repository, open Settings, Secrets and variables, Actions, and add: `APPLE_TEAM_ID`, `ASC_KEY_ID`, `ASC_ISSUER_ID`, and `ASC_KEY_P8` (the full text of the `.p8` file).
4. Open Actions, TestFlight, Run workflow. When it finishes and Apple has processed the build, it appears in the TestFlight tab.

### With a Mac
Install Node 22 and Xcode, then run `npm ci && npx cap sync ios && npx cap open ios`. Pick your team under Signing & Capabilities, choose Product, Archive, then Distribute App.

## Android
Install Node 22, JDK 21 and the Android SDK. Put `wardrush.jks` and `keystore.properties` in `android/`, then run `npm ci && npx cap sync android && cd android && ./gradlew assembleRelease`.
Raise `versionCode` in `android/app/build.gradle` for each update. Updates must be signed with the same key.

## Live 1v1
The iPhone and Android apps meet through two free public MQTT relays, EMQX and HiveMQ (`RELAYS` in `game/relay.js`). They are shared test services with no uptime promise, and anyone can read what passes through: a random player ID, match name, level, skins and answers. Nothing else is sent, and only while the 1v1 screens are open. For a public release, run your own MQTT server with secure WebSockets and put its address in `RELAYS`. Say in the store privacy forms that the match name is sent to a server.

## Changing the game
The source is in `game/`. Edit it there, run `sh game/build.sh`, then `npx cap sync`. The build writes `www/index.html`, so do not edit that file by hand.

## Releasing an update
Raise `VER` in `game/update.js`, then `versionName` and `versionCode` (Android) and `MARKETING_VERSION` (iPhone) to match, and run `sh game/build.sh`. Pushing to `main` puts the web app online. Older copies compare themselves with `www/version.json` and show an Update button.

## User quizzes
Clinical cases are written by Claude, which only the claude.ai page can reach (`sample`). The web and phone apps offer quick questions from the cards instead.

## Leaderboards
`server/setup.sql` also creates the daily, weekly and monthly leaderboards. If you ran an older copy, paste the new file into the Supabase SQL editor and press Run again. Nothing already saved is lost. Boards reset at midnight in India by themselves.

## Profile photos
Players can use their own photo or GIF (`game/photo.js`). The phone redraws it as one small JPEG, so the original file and its location data are never sent. It is stored in `wr_photos` and shown to every player with an ID on the leaderboards. Two reports hide a picture, and three hidden pictures stop that player from adding more. To remove one yourself, open `wr_photos` in the Supabase Table Editor and set `hidden` to true. Photos are never sent through the 1v1 relays. Say in the store privacy forms that profile photos are collected.

## Imported Anki decks
Decks are read and kept on the phone. They are never uploaded.

## Super Test
Two full exam papers open every weekend. The question bank and how to update it: `game/super/README.md`.
