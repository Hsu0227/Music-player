import { useState } from "react";
import { useMusic } from "../contexts/MusicContext";

export const Playlists = () => {
  const [newPlaylistName, setNewPlaylistName] = useState("");
  const [expandedPlaylistId, setExpandedPlaylistId] = useState(null);
  const [selectedPlaylistId, setSelectedPlaylistId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  const {
    createPlaylist,
    playlists,
    allSongs,
    addSongToPlaylist,
    currentSongIndex,
    handlePlayFromPlaylist,
    deletePlaylist,
    removeSongFromPlaylist,
  } = useMusic();

  const selectedPlaylist =
    playlists.find((playlist) => playlist.id === selectedPlaylistId) ?? null;

  const filterSongs = allSongs.filter((song) => {
    const matched =
      song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      song.artist.toLowerCase().includes(searchQuery.toLowerCase());

    const isAlreadyInPlaylist = selectedPlaylist?.songs.some(
      (s) => s.id === song.id,
    );

    return matched && !isAlreadyInPlaylist;
  });

  const handleCreatePlaylist = () => {
    if (newPlaylistName.trim()) {
      createPlaylist(newPlaylistName.trim());
      setNewPlaylistName("");
    }
  };

  const handleAddSong = (song) => {
    if (selectedPlaylist) {
      addSongToPlaylist(selectedPlaylist.id, song);
      setSearchQuery("");
      setShowDropdown(false);
    }
  };

  const deletePlaylistConfirmation = (playlist) => {
    if (
      window.confirm(
        `Are you sure you want to delete playlist "${playlist.name}"?`,
      )
    ) {
      deletePlaylist(playlist.id);
      if (expandedPlaylistId === playlist.id) {
        setExpandedPlaylistId(null);
        setSelectedPlaylistId(null);
      }
    }
  };

  const togglePlaylist = (playlistId) => {
    const shouldExpand = expandedPlaylistId !== playlistId;
    setExpandedPlaylistId(shouldExpand ? playlistId : null);
    setSelectedPlaylistId(shouldExpand ? playlistId : null);
    setSearchQuery("");
    setShowDropdown(false);
  };

  return (
    <div className="playlists">
      <h2>Playlists</h2>
      <div className="create-playlist">
        <h3>Create Playlist</h3>
        <div className="playlist-form">
          <input
            type="text"
            placeholder="Playlist Name..."
            className="playlist-input"
            onChange={(event) => setNewPlaylistName(event.target.value)}
            value={newPlaylistName}
          />
          <button className="create-btn" onClick={handleCreatePlaylist}>
            Create
          </button>
        </div>
      </div>
      <div className="playlists-list">
        {playlists.length === 0 ? (
          <p className="empty-message"> No playlists created yet.</p>
        ) : (
          playlists.map((playlist) => {
            const isExpanded = expandedPlaylistId === playlist.id;

            return (
              <div className="playlist-item" key={playlist.id}>
                <div
                  className={`playlist-header ${isExpanded ? "expanded" : ""}`}
                >
                  <button
                    className="playlist-toggle"
                    type="button"
                    onClick={() => togglePlaylist(playlist.id)}
                  >
                    <span className="playlist-name">{playlist.name}</span>
                  </button>
                  <div className="playlist-actions">
                    <button
                      className="delete-playlist-btn"
                      type="button"
                      aria-label={`Delete playlist ${playlist.name}`}
                      onClick={() => deletePlaylistConfirmation(playlist)}
                    >
                      🗑️
                    </button>
                  </div>
                  <button
                    className="playlist-toggle-icon"
                    type="button"
                    onClick={() => togglePlaylist(playlist.id)}
                  >
                    {isExpanded ? "−" : "+"}
                  </button>
                </div>
                <div
                  className={`playlist-content-wrapper ${isExpanded ? "expanded" : ""}`}
                  inert={!isExpanded}
                >
                  <div className="playlist-content-clip">
                    <div id={`playlist-content-${playlist.id}`}>
                      <div className="add-song-section">
                        <div className="search-container">
                          <input
                            type="text"
                            placeholder="Search songs to add..."
                            value={searchQuery}
                            onChange={(event) => {
                              setSearchQuery(event.target.value);
                              setShowDropdown(event.target.value.length > 0);
                            }}
                            onFocus={() => {
                              setShowDropdown(searchQuery.length > 0);
                            }}
                            className="song-search-input"
                          />
                          {selectedPlaylist?.id === playlist.id &&
                            showDropdown && (
                              <div className="song-dropdown">
                                {filterSongs.length === 0 ? (
                                  <div className="dropdown-item no-results">
                                    No songs found
                                  </div>
                                ) : (
                                  filterSongs.map((song) => (
                                    <div
                                      key={song.id}
                                      className="dropdown-item"
                                      onClick={() => handleAddSong(song)}
                                    >
                                      <span className="song-title">
                                        {song.title}
                                      </span>
                                      <span className="song-artist">
                                        {song.artist}
                                      </span>
                                    </div>
                                  ))
                                )}
                              </div>
                            )}
                        </div>
                      </div>
                      <div className="playlist-songs">
                        {playlist.songs.length === 0 ? (
                          <p className="empty-playlist">
                            No songs in the playlist
                          </p>
                        ) : (
                          playlist.songs.map((song, key) => (
                            <div
                              key={song.id}
                              className={`playlist-song ${currentSongIndex === allSongs.findIndex((s) => s.id === song.id) ? "active" : ""}`}
                              onClick={() =>
                                handlePlayFromPlaylist(
                                  song,
                                  playlist.songs,
                                  key,
                                )
                              }
                            >
                              <div className="song-info">
                                <span className="song-title">{song.title}</span>
                                <span className="song-artist">
                                  {song.artist}
                                </span>
                              </div>
                              <span className="song-duration">
                                {song.duration}
                              </span>
                              <button
                                className="remove-playlist-song-btn"
                                type="button"
                                onClick={(event) => {
                                  event.stopPropagation();
                                  removeSongFromPlaylist(playlist.id, song.id);
                                }}
                              >
                                ❌
                              </button>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
