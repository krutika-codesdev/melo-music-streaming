import { useMemo, useState } from "react";
import "./Search.css";

export default function Search({ songs = [], onPlay }) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredSongs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) return songs;

    return songs.filter((song) =>
      [song.title, song.artist, song.album, song.genre]
        .some((value) => value?.toLowerCase().includes(query))
    );
  }, [songs, searchQuery]);

  return (
    <section className="search-page">
      <header className="search-header">
        <h1>Search Music</h1>
        <p>Find your favourite songs and artists.</p>
      </header>

      <div className="search-input-wrapper">
        <span className="search-icon">⌕</span>
        <input
          type="search"
          placeholder="What do you want to listen to?"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          aria-label="Search songs, artists, albums or genres"
        />
        {searchQuery && (
          <button
            type="button"
            className="clear-search"
            onClick={() => setSearchQuery("")}
            aria-label="Clear search"
          >
            ×
          </button>
        )}
      </div>

      <div className="search-results">
        <div className="search-results-heading">
          <h2>{searchQuery ? "Search Results" : "All Songs"}</h2>
          <span>{filteredSongs.length} songs</span>
        </div>

        {filteredSongs.length > 0 ? (
          <div className="search-song-grid">
            {filteredSongs.map((song) => (
              <article className="search-song-card" key={song.id}>
                <img
                  src={song.cover}
                  alt={`${song.title} cover`}
                  className="search-song-cover"
                />

                <div className="search-song-info">
                  <h3>{song.title}</h3>
                  <p>{song.artist}</p>
                  <span>{song.genre}</span>
                </div>

                <button
                  type="button"
                  className="search-play-button"
                  onClick={() => onPlay?.(song)}
                  aria-label={`Play ${song.title}`}
                >
                  ▶
                </button>
              </article>
            ))}
          </div>
        ) : (
          <div className="search-empty-state">
            <span>⌕</span>
            <h3>No songs found</h3>
            <p>Try searching for another song or artist.</p>
          </div>
        )}
      </div>
    </section>
  );
}
