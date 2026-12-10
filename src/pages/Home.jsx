import { useMemo, useState } from "react";
import "./Home.css";

function CoverImage({ src, alt, className }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className={`${className} cover-fallback`} role="img" aria-label={alt}>
        <span>♪</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

function SongCard({ song, onPlay }) {
  return (
    <article className="song-card" onClick={() => onPlay && onPlay(song)}>
      <div className="song-cover-wrap">
        <CoverImage
          src={song.cover}
          alt={`${song.title} by ${song.artist}`}
          className="song-cover"
        />
        <button
          type="button"
          className="play-badge"
          aria-label={`Play ${song.title}`}
          onClick={(e) => {
            e.stopPropagation();
            onPlay && onPlay(song);
          }}
        >
          ▶
        </button>
      </div>
      <div className="song-meta">
        <h3 className="song-title" title={song.title}>
          {song.title}
        </h3>
        <p className="song-artist" title={song.artist}>
          {song.artist}
        </p>
      </div>
    </article>
  );
}

function Home({ songs = [], onPlay }) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = useMemo(() => {
    const values = songs
      .map((song) => song.genre || song.album)
      .filter(Boolean);
    return ["All", ...Array.from(new Set(values))];
  }, [songs]);

  const filteredSongs = useMemo(() => {
    if (selectedCategory === "All") return songs;
    return songs.filter(
      (song) => (song.genre || song.album) === selectedCategory
    );
  }, [songs, selectedCategory]);

  const trendingSongs = useMemo(() => filteredSongs.slice(0, 5), [filteredSongs]);

  const popularSongs = useMemo(() => {
    const subset = filteredSongs.slice(2, 7);
    return subset.length > 0 ? subset : filteredSongs;
  }, [filteredSongs]);

  const recentlyAdded = useMemo(
    () => [...filteredSongs].reverse().slice(0, 5),
    [filteredSongs]
  );

  const albums = useMemo(() => {
    const map = new Map();
    songs.forEach((song) => {
      const albumName = song.album || `${song.title} - Single`;
      if (!map.has(albumName)) {
        map.set(albumName, {
          name: albumName,
          artist: song.artist,
          cover: song.cover,
          leadSong: song,
        });
      }
    });
    return Array.from(map.values());
  }, [songs]);

  const artists = useMemo(() => {
    const map = new Map();
    songs.forEach((song) => {
      if (song.artist && !map.has(song.artist)) {
        map.set(song.artist, {
          name: song.artist,
          cover: song.cover,
          leadSong: song,
        });
      }
    });
    return Array.from(map.values());
  }, [songs]);

  return (
    <div className="home-page">
      <header className="home-hero">
        <p className="home-eyebrow">DISCOVER</p>
        <h1 className="home-title">Welcome to Melo</h1>
        <p className="home-subtitle">
          Explore trending tracks, popular hits, fresh additions, and featured albums and artists.
        </p>

        <div className="category-pills" role="tablist" aria-label="Music categories">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`pill-btn ${selectedCategory === category ? "active" : ""}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </header>

      {filteredSongs.length === 0 ? (
        <p className="empty-state">No tracks available in this category.</p>
      ) : (
        <>
          <section className="home-section">
            <h2 className="section-heading">Trending Now</h2>
            <div className="cards-grid">
              {trendingSongs.map((song) => (
                <SongCard key={`trending-${song.id}`} song={song} onPlay={onPlay} />
              ))}
            </div>
          </section>

          <section className="home-section">
            <h2 className="section-heading">Popular</h2>
            <div className="cards-grid">
              {popularSongs.map((song) => (
                <SongCard key={`popular-${song.id}`} song={song} onPlay={onPlay} />
              ))}
            </div>
          </section>

          <section className="home-section">
            <h2 className="section-heading">Recently Added</h2>
            <div className="cards-grid">
              {recentlyAdded.map((song) => (
                <SongCard key={`recent-${song.id}`} song={song} onPlay={onPlay} />
              ))}
            </div>
          </section>
        </>
      )}

      <section className="home-section">
        <h2 className="section-heading">Albums</h2>
        <div className="cards-grid">
          {albums.map((album) => (
            <article
              key={album.name}
              className="collection-card"
              onClick={() => onPlay && onPlay(album.leadSong)}
            >
              <CoverImage
                src={album.cover}
                alt={album.name}
                className="collection-cover"
              />
              <h3 className="song-title" title={album.name}>
                {album.name}
              </h3>
              <p className="song-artist" title={album.artist}>
                {album.artist}
              </p>
              <button
                type="button"
                className="collection-play-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  onPlay && onPlay(album.leadSong);
                }}
              >
                Play Album
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="home-section">
        <h2 className="section-heading">Artists</h2>
        <div className="cards-grid">
          {artists.map((artist) => (
            <article
              key={artist.name}
              className="artist-card"
              onClick={() => onPlay && onPlay(artist.leadSong)}
            >
              <CoverImage
                src={artist.cover}
                alt={artist.name}
                className="artist-avatar"
              />
              <h3 className="song-title" title={artist.name}>
                {artist.name}
              </h3>
              <p className="song-artist">Artist</p>
              <button
                type="button"
                className="collection-play-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  onPlay && onPlay(artist.leadSong);
                }}
              >
                Play Track
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;