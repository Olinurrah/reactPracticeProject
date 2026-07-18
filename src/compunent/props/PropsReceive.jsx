
const PropsReceive = ({arr}) => {
    return (
        <div>
            <h1>arr map </h1>
            <ul>
                {arr.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>
        </div>
    );
};

export default PropsReceive;