import { useState } from "react";


const Hookusestate = () => {
    const [count , setCount] = useState(10);
    const [name , setName] = useState("")
    return (
        <div>
            <h3>counter:{count} </h3>
            <button onClick={() => setCount(count + 5) }>add number</button>
            {/* name state */}
            <p>Your name is : {name}</p>
            <input type="text" placeholder="Enter your name" onChange={(e) => {setName(e.target.value)}} />
        </div>
    );
};

export default Hookusestate;