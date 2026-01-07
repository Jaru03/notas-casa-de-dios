import fetching from "@/src/lib/fetch";

export default async function Home() {
  const { songs } = fetching;
  songs.createSong({ title: "New Song", artist: "Unknown Artist" });

  return <div>hola</div>;
}
