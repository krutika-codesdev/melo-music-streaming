function SongCard({ song, onAddToPlaylist }) {
  return (
    <div className="song-card" onClick={() => onAddToPlaylist(song)}>
      <img src={song.cover} alt={`${song.title} cover`} className="song-cover" />
      <h3>{song.title}</h3>
      <p>{song.artist}</p>
    </div>
  );
}

export default SongCard;