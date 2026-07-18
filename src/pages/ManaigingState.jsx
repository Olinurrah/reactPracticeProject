import { useContext } from "react";
import { AssetContext } from "../App";


const ManaigingState = () => {
    const asset = useContext(AssetContext);
    return (
        <div>
            <h1>hello</h1>
            <p>asset:{asset}</p>
            
        </div>
    );
};

export default ManaigingState;