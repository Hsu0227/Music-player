import { useContext, createContext, useState, useEffect } from "react";

const MusicContext = createContext();

const songs = [
  {
    id: 1,
    title: "スキップ _ Skip",
    artist: "White Girl",
    url: "/Songs/スキップ _ Skip.mp3",
    duration: "3:22",
  },
  {
    id: 2,
    title: "Ao To Natsu",
    artist: "Mrs. GREEN APPLE",
    url: "/Songs/Ao To Natsu.mp3",
    duration: "4:30",
  },
  {
    id: 3,
    title: "BACK PACKER",
    artist: "SEOK MATTHEW, PARK GUNWOOK",
    url: "/Songs/BACK PACKER.mp3",
    duration: "2:57",
  },
  {
    id: 4,
    title: "Bruno Mars - Grenade (Official Music Video) I Throwback Thursday",
    artist: "Bruno Mars",
    url: "/Songs/Bruno Mars - Grenade (Official Music Video) I Throwback Thursday.mp3",
    duration: "3:30",
  },
  {
    id: 5,
    title: "Bruno Mars - Just The Way You Are (Official Music Video)",
    artist: "Bruno Mars",
    url: "/Songs/Bruno Mars - Just The Way You Are (Official Music Video).mp3",
    duration: "3:56",
  },
  {
    id: 6,
    title: "Bruno Mars - The Lazy Song (Official Music Video)",
    artist: "Bruno Mars",
    url: "/Songs/Bruno Mars - The Lazy Song (Official Music Video).mp3",
    duration: "3:19",
  },
  {
    id: 7,
    title: "HOMERUN",
    artist: "SEVENTEEN",
    url: "/Songs/HOMERUN.mp3",
    duration: "3:04",
  },
  {
    id: 8,
    title: "Mansae만세",
    artist: "SEVENTEEN",
    url: "/Songs/Mansae만세.mp3",
    duration: "3:06",
  },
  {
    id: 9,
    title:
      "Mrs. GREEN APPLE - ライラック【LIVE from ゼンジン未到とヴェルトラウム〜銘銘編〜】",
    artist: "Mrs. GREEN APPLE",
    url: "/Songs/Mrs. GREEN APPLE - ライラック【LIVE from ゼンジン未到とヴェルトラウム〜銘銘編〜】.mp3",
    duration: "5:08",
  },
  {
    id: 10,
    title: "Rock with you",
    artist: "SEVENTEEN",
    url: "/Songs/Rock with you.mp3",
    duration: "3:00",
  },
  {
    id: 11,
    title: "《那一年我們一起聽的陶喆》飛機場的10_30",
    artist: "David Tao",
    url: "/Songs/《那一年我們一起聽的陶喆》飛機場的10_30.mp3",
    duration: "5:27",
  },
  {
    id: 12,
    title: "【4K修復】 陶喆 《二十二》 華語R&B神級現場(Soul Power)",
    artist: "David Tao",
    url: "/Songs/【4K修復】 陶喆 《二十二》 華語R&B神級現場(Soul Power).mp3",
    duration: "3:59",
  },
  {
    id: 13,
    title: "找自己",
    artist: "David Tao",
    url: "/Songs/找自己.mp3",
    duration: "5:04",
  },
  {
    id: 14,
    title: "点描の唄  Tenbyouno Uta feat Sonoko Inoue",
    artist: "Mrs. GREEN APPLE, Sonoko Inoue",
    url: "/Songs/点描の唄  Tenbyouno Uta feat Sonoko Inoue.mp3",
    duration: "5:07",
  },
];

export const MusicProvider = ({ children }) => {
  const [allSongs, setAllSongs] = useState(songs);
  const [currentSong, setCurrentSong] = useState(songs[0]);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [listToPlay, setListToPlay] = useState(songs);
  const [indexInCurrentList, setIndexInCurrentList] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [playlists, setPlaylists] = useState([]);

  useEffect(() => {
    const savedList = localStorage.getItem("musicPlaylists");
    if (savedList) {
      const playlists = JSON.parse(savedList);
      setPlaylists(playlists);
    }
  }, []);

  useEffect(() => {
    if (playlists.length > 0) {
      localStorage.setItem("musicPlaylists", JSON.stringify(playlists));
    } else {
      localStorage.removeItem("musicPlaylists");
    }
  }, [playlists]);

  const handlePlaySong = (song, index) => {
    setListToPlay(allSongs);
    setIndexInCurrentList(index);
    setCurrentSong(song);
    setCurrentSongIndex(index);
    if (currentSong?.id === song.id && isPlaying) {
      pause();
    } else {
      play();
    }
  };

  const handlePlayFromPlaylist = (song, playlistSongs, index) => {
    setListToPlay(playlistSongs);
    setIndexInCurrentList(index);
    setCurrentSong(song);
    setCurrentSongIndex(allSongs.findIndex((item) => item.id === song.id));
    if (currentSong?.id === song.id && isPlaying) {
      pause();
    } else {
      play();
    }
  };

  const nextTrack = () => {
    if (listToPlay.length === 0) return;
    const nextIndex = (indexInCurrentList + 1) % listToPlay.length;
    const nextSong = listToPlay[nextIndex];
    setIndexInCurrentList(nextIndex);
    setCurrentSong(nextSong);
    setCurrentSongIndex(allSongs.findIndex((song) => song.id === nextSong.id));
    play();
  };

  const prevTrack = () => {
    if (listToPlay.length === 0) return;
    const prevIndex =
      (indexInCurrentList - 1 + listToPlay.length) % listToPlay.length;
    const prevSong = listToPlay[prevIndex];
    setIndexInCurrentList(prevIndex);
    setCurrentSong(prevSong);
    setCurrentSongIndex(allSongs.findIndex((song) => song.id === prevSong.id));
    play();
  };

  const formatTime = (time) => {
    if (isNaN(time) || time === undefined) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  const createPlaylist = (name) => {
    const newPlaylist = {
      id: Date.now(),
      name,
      songs: [],
    };
    setPlaylists((prev) => [...prev, newPlaylist]);
  };

  const deletePlaylist = (playlistId) => {
    setPlaylists((prev) => prev.filter((list) => list.id !== playlistId));
  };

  const addSongToPlaylist = (playlistId, song) => {
    setPlaylists((prev) =>
      prev.map((list) => {
        if (list.id === playlistId) {
          return { ...list, songs: [...list.songs, song] };
        } else {
          return list;
        }
      }),
    );
  };

  const removeSongFromPlaylist = (playlistId, songId) => {
    setPlaylists((prev) =>
      prev.map((list) =>
        list.id === playlistId
          ? {
              ...list,
              songs: list.songs.filter((song) => song.id !== songId),
            }
          : list,
      ),
    );
  };

  const play = () => {
    setIsPlaying(true);
  };

  const pause = () => {
    setIsPlaying(false);
  };

  return (
    <MusicContext.Provider
      value={{
        allSongs,
        handlePlaySong,
        handlePlayFromPlaylist,
        currentSong,
        currentSongIndex,
        currentTime,
        setCurrentTime,
        formatTime,
        duration,
        setDuration,
        nextTrack,
        prevTrack,
        isPlaying,
        play,
        pause,
        volume,
        setVolume,
        createPlaylist,
        deletePlaylist,
        playlists,
        addSongToPlaylist,
        removeSongFromPlaylist,
      }}
    >
      {children}
    </MusicContext.Provider>
  );
};

export const useMusic = () => {
  const contextValue = useContext(MusicContext);
  if (!contextValue) {
    throw new Error("useMusic must be used within a MusicProvider");
  }
  return contextValue;
};
