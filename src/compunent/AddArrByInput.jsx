import { useState } from "react";

const initialArtists = [
  {
    id: 1,
    name: "Leonardo da Vinci",
  },
  {
    id: 2,
    name: "Vincent van Gogh",
  },
];

export default function AddArrByInput() {
  const [artists, setArtists] = useState(initialArtists);
  const [artistName, setArtistName] = useState("");

  //see in console how to work
  console.log(artists)

  const handleAddArtist = () => {
    // Don't add empty values
      if (artistName.trim() === "") return;

    const newArtist = {
      id: artists.length + 1,
      name: artistName,
    };

    setArtists([...artists, newArtist]);

    // Clear input
    setArtistName("");
  };

  return (
    <>
      <input
        className="border p-3 my-2"
        type="text"
        placeholder="Enter artist name"
        value={artistName}
        onChange={(e) => setArtistName(e.target.value)}
      />

      <button className="btn ml-4 border-2" onClick={handleAddArtist}>
        Add Artist
      </button>

      {artists.map((artist) => (
        <h3 className="border p-2 my-2" key={artist.id}>{artist.name}</h3>
      ))}
    </>
  );
}