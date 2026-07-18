import { ArrowLeftFromLine } from "lucide-react";
import { useState } from "react";

const Counter = () => {
    
    const [digit, setDigit] = useState('')
    const [isOn, setIsOn] = useState(false)

   
    
console.log(digit);



     const handleOn = () => {
        setIsOn(true)

     }
     const handleOff = () => {
        setIsOn(false)
        setDigit("")

     }
// delete btn 

    const handleBtnDelete = () => {
        if(!isOn) return;
       setDigit("")

        
    }
    const handleBtnC = () => {
         if(!isOn) return;
        setDigit((prev) => prev.slice(0, -1))
    }
    const handleBtn = (value) => {
         if(!isOn) return;
        setDigit((prev) => prev + value)
    }

    const handleCalculator = () => {
         if(!isOn) return;
        try{
            setDigit(eval(digit).toString());
        } catch (error) {
            setDigit(error)
        }
    }

    return (
        <div>
            
        
            <div className="border border-pink-100 rounded-2xl w-96 mt-5 m-auto bg-pink-300">
                <h1 className="text-center font-light bg-pink-400 text-black rounded-2xl text w-1/4 ml-35 m-2">Calculator</h1>
                <div className="border border-pink-100 bg-gray-500 rounded-2xl w-90 h-40 mx-auto mt-4 text-end "> <span className="text-6xl p-5">{!isOn || digit.length > 8 ? "OFF"  :digit || "0"}</span></div>
                {/* <button onClick={handleBtnDelete} className="btn btn-error py-7 border border-amber-50 text-4xl my-2 ml-58">Delete</button>
                <button onClick={handleBtnDelete} className="btn btn-primary h-20 border border-amber-50 text-4xl text-red-500">Delete</button> */}

                <div className="grid grid-cols-4 gap-2 m-2 ">
                     <button onClick={handleOn} className="btn btn-active h-20 border border-amber-50 text-4xl text-red-500">ON</button>
                     <button onClick={handleOff} className="btn btn-accent h-20 border border-amber-50 text-4xl ">OFF</button>
                     <button onClick={handleBtnDelete} className="btn btn-primary h-20 border border-amber-50 text-4xl text-red-500">Del</button>
                     <button onClick={handleBtnC} className="btn btn-secondary h-20 border border-amber-50 text-4xl font-bold"> <ArrowLeftFromLine /></button>

                    
                    <button onClick={handleBtnDelete}  className="btn btn-primary h-20 border border-amber-50 text-4xl text-red-500">C</button>
                    <button onClick={()=>{handleBtn("()")}} className="btn btn-primary  h-20 border border-amber-50 text-4xl">()</button>
                    <button onClick={()=>{handleBtn("%")}}  className="btn btn-primary  h-20 border border-amber-50 text-4xl">%</button>
                    <button onClick={()=>{handleBtn("/")}}  className="btn btn-primary  h-20 border border-amber-50 text-4xl">/</button>


                    <button onClick={()=>{handleBtn("7")}}  className="btn  h-20 border border-amber-50 text-4xl">7</button>
                    <button onClick={() => {handleBtn("8")}} className="btn  h-20 border border-amber-50 text-4xl">8</button>
                    <button onClick={() => {handleBtn("9")}} className="btn  h-20 border border-amber-50 text-4xl">9</button>


                    <button onClick={()=>{handleBtn("*")}}  className="btn btn-primary  h-20 border border-amber-50 text-4xl">*</button>
                    <button onClick={() => {handleBtn("4")}} className="btn  h-20 border border-amber-50 text-4xl">4</button>
                    <button onClick={() => {handleBtn("5")}} className="btn  h-20 border border-amber-50 text-4xl">5</button>
                    <button onClick={() => {handleBtn("6")}} className="btn  h-20 border border-amber-50 text-4xl">6</button>


                    <button onClick={() => {handleBtn("-")}}  className="btn btn-primary  h-20 border border-amber-50 text-4xl">-</button>


                    <button onClick={() => {handleBtn("1")}} className="btn  h-20 border border-amber-50 text-4xl">1</button>
                    <button onClick={() => {handleBtn("2")}} className="btn  h-20 border border-amber-50 text-4xl">2</button>
                    <button onClick={() => {handleBtn("3")}} className="btn  h-20 border border-amber-50 text-4xl">3</button>


                    <button onClick={() => {handleBtn("+")}}  className="btn btn-primary h-20 border border-amber-50 text-4xl">+</button>
                    <button onClick={() => {handleBtn("+/-")}}  className="btn  h-20 border border-amber-50 text-4xl">+/-</button>
                    <button onClick={() => {handleBtn("0")}} className="btn  h-20 border border-amber-50 text-4xl">0</button>
                    <button onClick={() => {handleBtn(".")}}  className="btn  h-20 border border-amber-50 text-4xl">.</button>
                    <button onClick={() => {handleCalculator("=")}}  className="btn btn-secondary  h-20 border border-amber-50 text-4xl">=</button>
                </div>

            </div>
        </div>
    );
};

export default Counter;