import { createContext, useState } from "react";
import DonatorTeam from "./DonatoTeam/DonatorTeam";

export const DonationContext = createContext(0)


const DonationRoomContext = () => {




const [donation,setDonation] =useState(0)


    return (
        <div>

            {/* show totol money */}
            <div className="text-center text-3xl text-amber-500 p-10">Total Donation Funds : {donation}</div>
            
            {/* donation context provider */}
            <DonationContext.Provider value={[donation,setDonation]}>
                {/* <div className="border p-2 text-center">
                <h4>Donation Context Tree</h4>

                <DonatorTeam></DonatorTeam>
           </div> */}
           <DonatorTeam></DonatorTeam>
            </DonationContext.Provider>
         
        </div>
    );
};

export default DonationRoomContext;