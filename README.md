# Little Words

A cheerful, mobile-first English learning app for preschoolers. Children discover 20 animal words through pictures, pronunciation, animal sounds, and a simple picture quiz.

## Run locally

```sh
npm install
npm run dev
```

Open the local URL shown by Vite. To create a production build, run `npm run build`.

## Features

- Four simple routes: Home, Learn, Play, and My Stars.
- 20 animal word cards with phonics, example sentences, and browser speech synthesis.
- Separate Listen, Sentence, and Animal sound controls. The animal sound control plays a local recording when one is installed, and falls back to speaking the sound text until then.
- Picture quiz with three choices and a star for each correct answer.
- Learned-word tracking, category completion badge, and total stars saved in browser `localStorage`.
- Responsive, touch-friendly layout styled with Tailwind CSS.

Progress stays on the current browser/device. No account, backend, or database is used. Audio playback depends on browser/device audio support. See `CREDITS.md` before adding Freesound files: review each sound's exact license and keep credits when attribution is required.

### Add a Freesound recording

Download an appropriate recording from Freesound and place it in `public/audio/` with the filename listed in `src/data/animals.js` (for example `dog.mp3`). Update the corresponding row in `CREDITS.md` with the sound page, creator, and license. Use recordings that allow your intended use; CC0 is simplest, while CC BY requires attribution. Avoid non-commercial licenses if the app may be used commercially.
