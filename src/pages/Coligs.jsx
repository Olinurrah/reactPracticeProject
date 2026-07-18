import { use } from "react";

const Coligs = ({fetchColigs}) => {
    const coligs = use(fetchColigs)
    return (
        <div>
            <h1>coligs :{coligs.length} </h1>
            {
                coligs.map(colig => (<p>{colig.name}</p>))
            }
            
        </div>
    );
};

export default Coligs;