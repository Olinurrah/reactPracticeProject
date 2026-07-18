import { useContext } from "react";
import Am from "./Am";
import Bm from "./Bm";
import Cm from "./Cm";
import { DonationContext } from "../DonationRoomContext";

const Pm = () => {
    const [donation ,setDonation] = useContext(DonationContext)
    return (
        <div>
           <div className="border p-2">
             <h1>pm</h1>
             <button onClick={() => {
                setDonation(donation + 1000) }
             } className="btn">Donat</button>
             <div className="flex">
                <Am></Am>
                <Bm></Bm>
                <Cm></Cm>
             </div>
           </div>
        </div>
    );
};

export default Pm;