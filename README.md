# DeepRacket

A standalone React + Vite web app for badminton video analysis. It currently provides the product shell, local video selection, browser preview, and an analysis checklist. It does not upload video or run AI inference yet; metrics stay empty until a real processing pipeline is connected.

## Run locally

From this directory, with the repository's root dependencies installed:

```sh
npm run dev
```

Or install the dependencies listed in `package.json` in this folder and run the same command. Build with `npm run build`.

## Planned analysis pipeline

1. Upload and persist a video through an API, with a session record and processing status.
2. Sample frames and detect the court and players.
3. Estimate pose and classify strokes from temporal frame sequences.
4. Store timestamped events and derived metrics for the session view.

Model scores and accuracy should be displayed only after evaluation on a documented held-out dataset. The figures in the research paper are not treated as verified results for this implementation.
