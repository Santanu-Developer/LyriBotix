// Mock API responses to simulate backend behavior

//Music Import
import agarTumSaathHo from "../assets/music/Agar-Tum-Sath-Ho.mp3";
import apnaBanaLe from "../assets/music/Apna-Bana-Le.mp3";
import bojhena from "../assets/music/Bojhena.mp3";
import channa from "../assets/music/Channa.mp3";
import gallan from "../assets/music/Gallan.mp3";
import ilahi from "../assets/music/ILAHI.mp3";
import kesariya from "../assets/music/Kesariya.mp3";
import monMajhiRe from "../assets/music/Mon-Majhi-Re.mp3";
import raabta from "../assets/music/Raabta.mp3";
import rimjhim from "../assets/music/Rimjhim.mp3";
import torEkKothay from "../assets/music/Tor-Ek-Kothay.mp3";
import tumHiHo from "../assets/music/Tum-Hi-Ho.mp3";
import zinda from "../assets/music/Zinda.mp3";
import tumMile from "../assets/music/Tum-Mile.mp3";
import saasoKo from "../assets/music/Saaso-Ko.mp3";
import mareezE from "../assets/music/Mareez-E.mp3";
import bairan from "../assets/music/BAIRAN.mp3";

//Images Import
import agarTumSaathHoCover from "../assets/images/Agar-Tum-Sath-Ho.jpg";
import apnaBanaLeCover from "../assets/images/Apna-Bana-Le.jpg";
import bairanCover from "../assets/images/Bairan.jpg";
import bojhenaCover from "../assets/images/Bojhena.jpg";
import channaCover from "../assets/images/Channa.jpg";
import gallanCover from "../assets/images/Gallan.jpg";
import ilahiCover from "../assets/images/ILAHl.jpg";
import kesariyaCover from "../assets/images/Kesariya.jpg";
import mareezECover from "../assets/images/Mareez-E.jpg";
import monMajhiReCover from "../assets/images/Mon-Majhi-Re.jpg";
import raabtaCover from "../assets/images/Raabta.jpg";
import rimjhimCover from "../assets/images/Rimjhim.jpg";
import saasoKoCover from "../assets/images/Saaso-Ko.jpg";
import torEkKothayCover from "../assets/images/Tor-Ek-Kothay.jpg";
import tumHiHoCover from "../assets/images/Tum-Hi-Ho.jpg";
import tumMileCover from "../assets/images/Tum-Mile.jpg";
import zindaCover from "../assets/images/Zinda.jpg";














/**
 * BRIDGE TO BACKEND (PHASE 4 & 5)
 * --------------------------------
 * Currently, these functions use mock data to simulate a real backend.
 * To integrate with your server (Node.js/Python):
 * 
 * 1. Replace 'await sleep(ms)' with actual 'fetch()' or 'axios' calls.
 * 2. Example: 
 *    const response = await fetch('/api/chat', { method: 'POST', body: JSON.stringify({ message }) });
 *    const data = await response.json();
 *    return data;
 */

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * MOCK DATABASE OF SONGS (PHASE 1 & 2)
 * In production, this data will come from your Database (SQL/NoSQL)
 * or via real-time Spotify API search results.
 */
const moodSongs = {
  happy: [
    {
      id: 1,
      title: "Kesariya",
      artist: "Arijit Singh",
      albumCover: kesariyaCover,
      previewUrl: kesariya
    },
    {
      id: 2,
      title: "Ilahi",
      artist: "Arijit Singh", 
      albumCover: ilahiCover,   
      previewUrl: ilahi
    },
    {
      id: 3,
      title: "Gallan Goodiyaan",
      artist: "Farhan Akhtar",
      albumCover: gallanCover,
      previewUrl: gallan
    },
    {
      id: 4,
      title: "Tum Mile",
      artist: "Arijit Singh",
      albumCover: tumMileCover,
      previewUrl: tumMile
    },
    {
      id: 5,
      title: "Bairan",
      artist: "Arijit Singh",
      albumCover: bairanCover,
      previewUrl: bairan
    },
  ],
  sad: [
    {
      id: 6,
      title: "Tum Hi Ho",
      artist: "Arijit Singh",
      albumCover: tumHiHoCover,
      previewUrl: tumHiHo
    },
    {
      id: 7,
      title: "Channa Mereya",
      artist: "Arijit Singh",
      albumCover: channaCover,
      previewUrl: channa
    },
    {
      id: 8,
      title: "Agar Tum Saath Ho",
      artist: "Alka Yagnik, Arijit Singh",
      albumCover: agarTumSaathHoCover,
      previewUrl: agarTumSaathHo
    },
    {
      id: 9,
      title: "Saaso Ko",
      artist: "Arijit Singh",
      albumCover: saasoKoCover, 
      previewUrl: saasoKo
    },
    {
      id: 10,
      title: "Mareez-E",
      artist: "Arijit Singh",
      albumCover: mareezECover,
      previewUrl: mareezE
    }
  ],
  energetic: [
    {
      id: 11,
      title: "Zinda",
      artist: "Siddharth Mahadevan",
      albumCover: zindaCover,
      previewUrl: zinda
    },
  ],
  chill: [
    {
      id: 12,
      title: "Apna Bana Le",
      artist: "Arijit Singh",
      albumCover: apnaBanaLeCover,
      previewUrl: apnaBanaLe
    },
    {
      id: 13,
      title: "Raabta",
      artist: "Arijit Singh",
      albumCover: raabtaCover,
      previewUrl: raabta
    }
  ],
  bengali: [
    {
      id: 14,
      title: "Mon Majhi Re",
      artist: "Arijit Singh",
      albumCover: monMajhiReCover,
      previewUrl: monMajhiRe
    },
    {
      id: 15,
      title: "Bojhena Shey Bojhena",
      artist: "Arijit Singh",
      albumCover: bojhenaCover,
      previewUrl: bojhena
    },
    {
      id: 16,
      title: "Rimjhim",
      artist: "Arijit Singh",
      albumCover: rimjhimCover,
      previewUrl: rimjhim
    },
    {
      id: 17,
      title: "Tor Ek Kothay",
      artist: "Arijit Singh",
      albumCover: torEkKothayCover,
      previewUrl: torEkKothay
    },
  ]
};

export const sendChatMessage = async (message) => {
  await sleep(1500); // Simulate AI thinking time
  
  const lowerMsg = message.toLowerCase();
  let response = "That's interesting! Based on your mood, I recommend checking out some upbeat tracks to keep the energy going.";
  
  if (lowerMsg.includes("sad") || lowerMsg.includes("down") || lowerMsg.includes("dukh")) {
    response = "I'm sorry to hear that. Music can be a great comfort. Here are some soothing tracks for you.";
  } else if (lowerMsg.includes("happy") || lowerMsg.includes("khush") || lowerMsg.includes("excited")) {
    response = "That's great! Let's keep those positive vibes flowing with some high-energy music!";
  } else if (lowerMsg.includes("chill") || lowerMsg.includes("relax") || lowerMsg.includes("shaant")) {
    response = "Perfect. I've got some smooth, relaxing tracks that will help you unwind.";
  } else if (lowerMsg.includes("bengali") || lowerMsg.includes("bangla")) {
    response = "Aha! Bengali music has a special soul. Here are some beautiful Bengali tracks for you.";
  } else if (lowerMsg.includes("energetic") || lowerMsg.includes("power") || lowerMsg.includes("jossh")) {
    response = "Let's go! Time to pump up the volume with some high-energy hits!";
  }

  return {
    id: Date.now(),
    text: response,
    sender: "ai",
    timestamp: new Date().toISOString(),
  };
};

export const getRecommendedSongs = async (moodText) => {
  await sleep(1000);
  const lowerText = moodText.toLowerCase();
  
  if (lowerText.includes("sad") || lowerText.includes("down") || lowerText.includes("dukh")) return moodSongs.sad;
  if (lowerText.includes("happy") || lowerText.includes("khush") || lowerText.includes("excited")) return moodSongs.happy;
  if (lowerText.includes("chill") || lowerText.includes("relax") || lowerText.includes("shaant")) return moodSongs.chill;
  if (lowerText.includes("bengali") || lowerText.includes("bangla")) return moodSongs.bengali;
  if (lowerText.includes("energetic") || lowerText.includes("power") || lowerText.includes("jossh")) return moodSongs.energetic;

  // Default to a mix or happy if no keyword found
  return [...moodSongs.happy, ...moodSongs.chill].sort(() => 0.5 - Math.random()).slice(0, 4);
};

export const createPlaylist = async (name) => {
  await sleep(500);
  return {
    id: Date.now(),
    name,
    songs: [],
    isOpen: true,
  };
};

export const addSongToPlaylist = async (playlistId, song) => {
  await sleep(300);
  return { playlistId, song };
};
