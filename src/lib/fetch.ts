import axios from "axios";

const baseURL = process.env.BASE_URL;

const getSongs = async () => {
  const {data} = await axios.get(`${baseURL}/api/songs`);
  console.log(data);
};

const createSong = async (songData: Record<string, unknown>) => {
  const {data} = await axios.post(`${baseURL}/api/songs`, songData);
  console.log(data);
}

const fetching = {
  songs: {
    getSongs,
    createSong
  }
}

export default fetching;