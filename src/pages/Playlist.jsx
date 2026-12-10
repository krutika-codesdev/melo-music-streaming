import { useState } from "react";
import "./Playlist.css";

export default function Playlist({
  songs = [],
  playlists = [],
  onCreatePlaylist,
  onAddSong,
  onRemoveSong,
  onPlay,
}) {
  const [playlistName, setPlaylistName] = useState("");
  const [selectedPlaylist, setSelectedPlaylist] = useState(null);

  const activePlaylist = playlists.find(
    (playlist) => playlist.id === selectedPlaylist
  );

  const handleCreate = (e) => {
    e.preventDefault();
    if (!playlistName.trim()) return;

    onCreatePlaylist?.(playlistName.trim());
    setPlaylistName("");
  };

  return (
    <section className="playlist-page">
      <h1>Your Playlists</h1>
      <p>Create and organise your favourite music.</p>

      <form onSubmit={handleCreate} className="playlist-create-form">
        <input
          type="text"
          placeholder="Enter playlist name"
          value={playlistName}
          onChange={(e) => setPlaylistName(e.target.value)}
        />
        <button type="submit">Create Playlist</button>
      </form>

      <div className="playlist-list">
        {playlists.length === 0 ? (
          <p>No playlists yet. Create your first playlist!</p>
        ) : (
          playlists.map((playlist) => (
            <button
              key={playlist.id}
              type="button"
              onClick={() => setSelectedPlaylist(playlist.id)}
              className={
                selectedPlaylist === playlist.id ? "selected" : ""
              }
            >
              {playlist.name}
            </button>
          ))
        )}
      </div>

      {activePlaylist && (
        <div className="playlist-details">
          <h2>{activePlaylist.name}</h2>

          {activePlaylist.songIds.length === 0 ? (
            <p>This playlist is empty.</p>
          ) : (
            activePlaylist.songIds.map((songId) => {
              const song = songs.find((item) => item.id === songId);
              if (!song) return null;

              return (
                <div className="playlist-song" key={song.id}>
                  <img src={song.cover} alt={song.title} />
                  <div>
                    <h3>{song.title}</h3>
                    <p>{song.artist}</p>
                  </div>
                  <button onClick={() => onPlay?.(song)}>Play</button>
                  <button
                    onClick={() =>
                      onRemoveSong?.(activePlaylist.id, song.id)
                    }
                  >
                    Remove
                  </button>
                </div>
              );
            })
          )}

          <h3>Add songs</h3>
          {songs
            .filter((song) => !activePlaylist.songIds.includes(song.id))
            .map((song) => (
              <button
                key={song.id}
                onClick={() => onAddSong?.(activePlaylist.id, song.id)}
              >
                + {song.title}
              </button>
            ))}
        </div>
      )}
    </section>
  );
}
