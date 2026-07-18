import { createContext, Suspense } from "react";
import Testeventpass from "./compunent/Testeventpass";
import ApifetchPsge from "./pages/ApifetchPsge";
import ReactEventHendleDocsRead from "./pages/ReactEventHendleDocsRead";
import TinTonToi from "./pages/TinTonToi";
import Friends from "./pages/Friends";
import Coligs from "./pages/Coligs";
import Form from "./compunent/Form";
import AddArrByInput from "./compunent/AddArrByInput";
import MovingDot from "./compunent/MovingDot";
import ObjectManupulate from "./compunent/ObjectManupulate";
import ObjForm from "./compunent/ObjForm";
import ManaigingState from "./pages/ManaigingState";
import DonationContext from "./pages/donationBoard/DonationRoomContext";
import { Calculator } from "lucide-react";
import Counter from "./compunent/Counter";


// const fetchUsers = fetch("https://jsonplaceholder.typicode.com/users")
// .then(res => res.json())

// const fetchFriends = fetch("https://jsonplaceholder.typicode.com/users")
//     .then(res => res.json())

// const fetchColigs = fetch("https://jsonplaceholder.typicode.com/users")
// .then(res => res.json());

const asset = "goldddd";

export const AssetContext = createContext("")

const App = () => {




  return (
    <div>
     {/* <TinTonToi /> */}
     {/* <ReactEventHendleDocsRead />
     <Testeventpass /> */}
     <Suspense fallback={<div>Loading...</div>}>
       {/* <ApifetchPsge fetchUsers={fetchUsers} />
       <Friends fetchFriends={fetchFriends} /> */}
       {/* <Coligs fetchColigs={fetchColigs}></Coligs> */}
     </Suspense>
     <AssetContext.Provider value={asset}>
     {/* <Form /> */}
     {/* <AddArrByInput></AddArrByInput> */}
     {/* <MovingDot></MovingDot> */}
     {/* <ObjectManupulate /> */}
     {/* <ObjForm /> */}

     
          {/* <ManaigingState /> */}
     </AssetContext.Provider>
     {/* <ManaigingState /> */}
     {/* <DonationContext /> */}
     <Counter></Counter>
     
    </div>
  );
};

export default App;