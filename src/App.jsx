import { useEffect, useState } from "react";
import { songs } from "./data/songs";

import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import Search from "./pages/Search";
import Playlist from "./pages/Playlist";
import Player from "./components/Player";

import "./App.css";

function App() {
  // Navigation
  const [activePage, setActivePage] = useState("home");

  // Music player
  const [currentSong, setCurrentSong] = useState(null);

  // Load saved playlists from localStorage
  const [playlists, setPlaylists] = useState(() => {
    try {
      const savedPlaylists = localStorage.getItem("melo-playlists");
      return savedPlaylists ? JSON.parse(savedPlaylists) : [];
    } catch {
      return [];
    }
  });

  // Save playlists whenever they change
  useEffect(() => {
    localStorage.setItem("melo-playlists", JSON.stringify(playlists));
  }, [playlists]);

  // Select a song to play
  const handlePlay = (song) => {
    setCurrentSong(song);
  };

  // Move to next song
  const handleNext = () => {
    if (!currentSong) return;

    const currentIndex = songs.findIndex(
      (song) => song.id === currentSong.id
    );

    const nextIndex = (currentIndex + 1) % songs.length;
    setCurrentSong(songs[nextIndex]);
  };

  // Move to previous song
  const handlePrevious = () => {
    if (!currentSong) return;

    const currentIndex = songs.findIndex(
      (song) => song.id === currentSong.id
    );

    const previousIndex =
      (currentIndex - 1 + songs.length) % songs.length;

    setCurrentSong(songs[previousIndex]);
  };

  // Create playlist
  const handleCreatePlaylist = (name) => {
    const trimmedName = name.trim();

    if (!trimmedName) return;

    const newPlaylist = {
      id: Date.now(),
      name: trimmedName,
      songIds: [],
    };

    setPlaylists((previous) => [...previous, newPlaylist]);
  };

  // Add song to playlist
  const handleAddSong = (playlistId, songId) => {
    setPlaylists((previous) =>
      previous.map((playlist) =>
        playlist.id === playlistId &&
        !playlist.songIds.includes(songId)
          ? {
              ...playlist,
              songIds: [...playlist.songIds, songId],
            }
          : playlist
      )
    );
  };

  // Remove song from playlist
  const handleRemoveSong = (playlistId, songId) => {
    setPlaylists((previous) =>
      previous.map((playlist) =>
        playlist.id === playlistId
          ? {
              ...playlist,
              songIds: playlist.songIds.filter(
                (id) => id !== songId
              ),
            }
          : playlist
      )
    );
  };

  // Render selected page
  const renderPage = () => {
    switch (activePage) {
      case "home":
        return <Home songs={songs} onPlay={handlePlay} />;

      case "search":
        return <Search songs={songs} onPlay={handlePlay} />;

      case "playlist":
        return (
          <Playlist
            songs={songs}
            playlists={playlists}
            onCreatePlaylist={handleCreatePlaylist}
            onAddSong={handleAddSong}
            onRemoveSong={handleRemoveSong}
            onPlay={handlePlay}
          />
        );

      default:
        return <Home songs={songs} onPlay={handlePlay} />;
    }
  };

  return (
    <div className="app-container">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
      />

      <main className="main-content">
        {renderPage()}
      </main>

      <Player
        currentSong={currentSong}
        onNext={handleNext}
        onPrevious={handlePrevious}
      />
    </div>
  );
}

export default App;