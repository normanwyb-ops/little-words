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
- 20 animal word cards with phonics, animal sounds, example sentences, and browser speech synthesis.
- Picture quiz with three choices and a star for each correct answer.
- Learned-word tracking, category completion badge, and total stars saved in browser `localStorage`.
- Responsive, touch-friendly layout styled with Tailwind CSS.

Progress stays on the current browser/device. No account, backend, or database is used. Speech playback depends on browser/device SpeechSynthesis support.
