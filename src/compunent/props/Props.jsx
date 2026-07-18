import PropsReceive from "./PropsReceive";

const arr = [400, 400,222,4422,123,04040,`123456<h1>hello</h1>`]
const Props = () => {
    return (
        <div>
            <PropsReceive arr={arr} />
        </div>
    );
};

export default Props;