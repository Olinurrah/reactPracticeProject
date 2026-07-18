import { use } from "react";
import { DonationContext } from "../DonationRoomContext";

const Am = () => {
    const [donation ,setDonation] = use(DonationContext);
    return (
        <div className="border px-5 ">
           <h1>Am</h1> 
           <button className=" btn btn-primary" onClick={()=>{
            setDonation(donation + 500)
           }}> Donat</button>
           <button onClick={() => {
            setDonation( donation-500)
           }}>reDonat</button>
        </div>
    );
};

export default Am;