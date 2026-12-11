# Melo – Music Streaming Interface

Melo is a front-end music streaming interface built with React.js. It provides a simple and organized platform for discovering, searching, playing, and managing music through playlists.

## Live Demo

https://melo-music-streaming.vercel.app/

## Features

- **Home:** Browse the available music collection.
- **Search:** Find songs by title, artist, album, or genre.
- **Music Player:** Play and pause songs, and navigate between tracks using playback controls.
- **Playlist Management:** Create playlists, select playlists, add songs, and remove songs.
- **Duplicate Prevention:** Prevents the same song from being added multiple times to a playlist.
- **Persistent Storage:** Saves playlist information in browser localStorage, so it remains available after refreshing the page.
- **Sidebar Navigation:** Navigate between the Home, Search, and Playlist sections.

## Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Component-based UI development |
| JavaScript (ES6+) | Application logic and interactivity |
| HTML5 | Application structure and audio support |
| CSS3 | Styling and responsive layout |
| Vite | Development server and build tool |
| HTML5 Audio API | Music playback |
| localStorage | Playlist persistence |
| Git and GitHub | Version control and collaboration |
| Vercel | Deployment and hosting |

## Project Structure

```text
melo-music-streaming/
├── public/
│   ├── audio/              # Local audio files
│   └── covers/             # Song cover images
├── src/
│   ├── components/
│   │   ├── Player.jsx
│   │   ├── Player.css
│   │   ├── Sidebar.jsx
│   │   └── Sidebar.css
│   ├── data/
│   │   └── songs.js        # Song catalogue
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Home.css
│   │   ├── Search.jsx
│   │   ├── Search.css
│   │   ├── Playlist.jsx
│   │   └── Playlist.css
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

1. Clone the repository:

```bash
git clone https://github.com/krutika-codesdev/melo-music-streaming.git
```

2. Navigate to the project directory:

```bash
cd melo-music-streaming
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in the terminal, usually:

```text
http://localhost:5173/
```

### Production Build

To generate a production build:

```bash
npm run build
```

The generated production files are placed in the `dist/` directory.

## Application Architecture

Melo follows a component-based architecture. The main `App.jsx` component manages shared application state and connects the pages and reusable components.

- React state manages navigation, the currently selected song, and playlists.
- Props and callback functions connect child components with the main application.
- `useEffect` synchronizes playlist information with localStorage.
- JavaScript array methods support song searching and playlist operations.
- The HTML5 Audio API handles browser-based audio playback.

## Limitations

- Uses a predefined collection of songs.
- Does not currently include user authentication.
- Playlist information is stored locally in the browser.
- Does not provide cloud-based playlist synchronization.
- Does not integrate with external music streaming services.

## Future Enhancements

- User registration and authentication.
- Backend database integration.
- Expanded music catalogue through a music API.
- Personalized music recommendations.
- Cloud-based playlist synchronization.
- Additional playback features such as shuffle and repeat.

## Deployment

The application is deployed using Vercel:

https://melo-music-streaming.vercel.app/

## Team

- Krutika P Mohanty
- Gundluru Keerthi
- Rakshita
- Naveen N

---

**Melo – Discover, organize, and enjoy your music.**