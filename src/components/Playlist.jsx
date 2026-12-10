function Playlist({ playlist }) {
  return (
    <div className="playlist-container">
      <h2>Your Playlist</h2>
      {playlist.length === 0 ? (
        <p className="empty-playlist">No songs added yet. Click a song to add it!</p>
      ) : (
        <ul className="playlist-list">
          {playlist.map((song) => (
            <li key={song.id} className="playlist-item">
              <img src={song.cover} alt={song.title} className="playlist-img" />
              <div className="playlist-info">
                <h4>{song.title}</h4>
                <p>{song.artist}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Playlist;