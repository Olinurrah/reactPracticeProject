import { useState } from "react";
// import{picList} from "../assets//hero.png"

const Testeventpass = () => {
     const [index, setIndex] = useState(0);
     const [showMore, setShowMore] = useState(false);


     const hendleIndexbtn = () =>{
        setIndex(index + 1)
     }

     const hendleShowMore =()=> {
        setShowMore(!showMore )
     }


    return (
        <div>
         
            <h1>react state</h1>
            <h1>Index: {index}</h1>
            <button onClick={hendleIndexbtn}>index</button>
            <h2>
        <i>olinur rahman </i>
        by Author
      </h2>
      <h3>
        ({index + 1} of {length})
      </h3>
      <button onClick={hendleShowMore}>
        {showMore ? "Hide" : "Show"} details
      </button>
      {showMore && <p>Lorem ipsum dolor sit.</p>}
      <img src="../assets/hero.png" alt="heroPic" />
        </div>
    );
};

export default Testeventpass;