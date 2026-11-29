# Azhar Quiz Master

Create a modern, interactive Web Development Quiz App named 'Azhar Quiz Master' (created by Azhar Ali) with a dark-blue and white theme. Include a start screen where users enter their name, 10 multiple-choice questions on HTML, CSS, and JavaScript where each question has exactly 4 options (A, B, C, D). Add a 30-second countdown timer for each question that resets back to 30 seconds on every new question (and automatically moves to the next question if time runs out). Include a live progress bar, instant green/red answer feedback, a final score card with a 'Restart Quiz' button, and a live Leaderboard screen. Connect this app directly to Firebase Firestore (collection name: 'leaderboard') to save and display user names, scores, and timestamps using this exact Firebase config:
const firebaseConfig = { apiKey: "AIzaSyAzpwIMU_ltMhiiOf2_AnSQEl8YvDUjCVA", authDomain: "://firebaseapp.com", projectId: "azhar-quiz-app", storageBucket: "azhar-quiz-app.firebasestorage.app", messagingSenderId: "374469340524", appId: "1:374469340524:web:aa45c2eea338ed259b1749", measurementId: "G-XC63P2M524" };

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/a466168f-127c-47da-8328-69654ea3b6b1).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
