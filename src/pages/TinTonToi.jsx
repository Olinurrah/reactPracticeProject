import { Circle, X } from "lucide-react";

import { useRef, useState } from "react";

let  data = ["","","","","","","","","",];
const TinTonToi = () => {
    const [count , setCount] =useState(0);
    const [lock, setLock] = useState(false);
    const titleRef = useRef(null);
    const box1 = useRef(null);
    const box2 = useRef(null);
    const box3 = useRef(null);
    const box4 = useRef(null);
    const box5 = useRef(null);
    const box6 = useRef(null);
    const box7 = useRef(null);
    const box8 = useRef(null);
    const box9 = useRef(null);

    const boxes = [box1, box2, box3, box4, box5, box6, box7, box8, box9];

    const toggle = (e, num) =>{
        if(lock){
            return 0;
        }
        if(count%2===0){
            e.target.innerHTML =  `<div><h1>X</h1></div>`;
            data[num] = "X";
            setCount(count + 1);
        }else{
            e.target.innerHTML =  `<div><h1>O</h1></div>`;
            data[num] = "O";
            setCount(count + 1);
        }
        checkWinner();
    }
const checkWinner = () => {
    if(data[0]===data[1] && data[1]===data[2] && data[2] !=="")
    {
        won(data[2]);
    }
    else if(data[3]===data[4] && data[4]===data[5] && data[5] !=="")
    {
        won(data[5]);
    }
    else if(data[6]===data[7] && data[7]===data[8] && data[8] !=="")
    {
        won(data[8]);
    }
    else if(data[0]===data[3] && data[3]===data[6] && data[6] !=="")
    {
        won(data[6]);
    }
    else if(data[1]===data[4] && data[4]===data[7] && data[7] !=="")
    {
        won(data[7]);
    }
    else if(data[2]===data[5] && data[5]===data[8] && data[8] !=="")
    {
        won(data[8]);
    }
    else if(data[0]===data[4] && data[4]===data[8] && data[8] !=="")
    {
        won(data[8]);
    }
    else if(data[2]===data[4] && data[4]===data[6] && data[6] !=="")
    {
        won(data[6]);
    }   
    
}
const won = (winner) => {
    setLock(true);
    if(winner === "X")
    {
        titleRef.current.innerHTML = `Congratulations! Player X won!`;
    }
    else
   {
       titleRef.current.innerHTML = `Congratulations! Player O won!`;
   }
}
const reset = ()=>{
    setLock(false);
    data = ["", "", "", "", "", "", "", "", ""];
    titleRef.current.innerHTML = `Tic Tac Toe game`;
    boxes.map((e) => {
        e.current.innerHTML = "";
    })};
    return (
        <>
        <div className=" text-center justify-center">
            <h1 ref={titleRef} className="my-5 text-center"> TinTonToi game</h1>

            <div className="flex flex-col-reverse w-70 h-70 gap-2 m-auto">
                <div className="flex gap-2">
                   <div className="w-20 h-20 bg-gray-500" ref={box1} onClick={(e) => toggle(e, 0)}></div>
                   <div className="w-20 h-20 bg-gray-500" ref={box2} onClick={(e) => toggle(e, 1)}></div>
                   <div className="w-20 h-20 bg-gray-500" ref={box3} onClick={(e) => toggle(e, 2)}></div>
                </div>
                <div className="flex gap-2">
                   <div className="w-20 h-20 bg-gray-500" ref={box4} onClick={(e) => toggle(e, 3)}></div>
                   <div className="w-20 h-20 bg-gray-500" ref={box5} onClick={(e) => toggle(e, 4)}></div>
                   <div className="w-20 h-20 bg-gray-500" ref={box6} onClick={(e) => toggle(e, 5)}></div>
                </div>
                <div className="flex gap-2">
                   <div className="w-20 h-20 bg-gray-500" ref={box7} onClick={(e) => toggle(e, 6)}></div>
                   <div className="w-20 h-20 bg-gray-500" ref={box8} onClick={(e) => toggle(e, 7)}></div>
                   <div className="w-20 h-20 bg-gray-500" ref={box9} onClick={(e) => toggle(e, 8)}></div>
                </div>
            </div>
            <button onClick={() => {reset()}} className="btn bg-gray-500 w-25 h-10 rounded-2xl  my-5 ">Reset</button>

        </div>
        <div className="bg-gray-500">
            <X />
            <Circle />
        </div>
        </>
    );
};

export default TinTonToi;