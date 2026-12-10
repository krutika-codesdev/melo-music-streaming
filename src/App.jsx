import { useState } from 'react';
import './App.css';
import { songs } from './data';
import SongCard from './components/SongCard';
import Playlist from './components/Playlist';

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [playlist, setPlaylist] = useState([]);
  const [activeView, setActiveView] = useState("home"); // "home" or "library"

  // 1. Add song to playlist (prevent duplicates)
  const addToPlaylist = (song) => {
    if (!playlist.find((item) => item.id === song.id)) {
      setPlaylist([...playlist, song]);
      alert(`${song.title} added to your library!`);
    } else {
      alert("Song is already in your playlist.");
    }
  };

  // 2. Filter songs based on search input
  const filteredSongs = songs.filter((song) =>
    song.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    song.artist.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-layout">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <h2>Melo</h2>
        <nav>
          <ul>
            <li 
              className={activeView === "home" ? "active-nav" : ""} 
              onClick={() => setActiveView("home")}
            >
              Home
            </li>
            <li 
              className={activeView === "library" ? "active-nav" : ""} 
              onClick={() => setActiveView("library")}
            >
              Your Library
            </li>
          </ul>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">
        {activeView === "home" ? (
          <>
            <h1>Discover Music</h1>
            
            {/* Search Bar */}
            <div className="search-container">
              <input 
                type="text" 
                placeholder="Search by song or artist..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>

            {/* Song Grid */}
            <div className="song-grid">
              {filteredSongs.length > 0 ? (
                filteredSongs.map((song) => (
                  <SongCard key={song.id} song={song} onAddToPlaylist={addToPlaylist} />
                ))
              ) : (
                <p>No songs found matching "{searchTerm}"</p>
              )}
            </div>
          </>
        ) : (
          /* Library View */
          <Playlist playlist={playlist} />
        )}
      </main>

      {/* PLAYER BAR */}
      <footer className="player-bar">
        <p>Play controls (Play, Pause, Next) will go here</p>
      </footer>
    </div>
  );
}

export default App;