import { useContext, useState } from "react";
import { AssetContext } from "../App";

const initartists = [
  {
    id: 0,
    name: "Kalimi joy",
    
  },
  {
    id: 1,
    name: "Lohory Cheese",
    
  },
  {
    id: 2,
    name: "Spaghetti Kasi",
    
  },
];

export default function Form() {

  const [artists, setArtists] = useState(initartists);
  //declere a new state for create a new arr/artist name by clicking bnt
  const [artistname, setArtistName]= useState('')
console.log(artists);

const handleAddArtists = () =>{
    // use trire method for aviode empty arr data
 if (artistname.trim() === "") return;
// create a new arr
    const newArtist = {
        // generate a unuque id
        id :artists.length + 1,
        // add a artist name bt input form user
        name:artistname,
    }
    
    // setting new artist 
    setArtists([...artists, newArtist])
// clear input fill after add arr
     setArtistName("");
}
const handleDelete = (id) => {
    const remainArtists = artists.filter(
        (artist) => artist.id !== id
    );
    setArtists(remainArtists);
}
  
// setArtists(artists.filter((artist) => artist.id !== deleteId));
const handleReplaceArtist = (id) => {
    setArtists(
        artists.map((artist) => artist.id === id ? {...artist, name:"olinur"} :artist)
    )
}
  return (
    
     <>
     <input 
     type="text"
      placeholder="Enter Artist Name "
       value={artistname}
        onChange={(e) => setArtistName(e.target.value)}/>
     {
        artists.map(artist => (<h1 key={artist.id}>{artist.name}</h1>))
     }
     <button onClick={handleAddArtists} className="btn">Add Artists</button>
    {
        artists.map((artist) => (
        <div key={artist.id}>
            <span>{artist.name}</span>
        <button className="btn m-2" onClick={() => handleDelete(artist.id)}>Delete</button></div>))
    }
    <button onClick={() => handleReplaceArtist(2)}>replece </button>
    
     </>
        
        
  );
}


