

const PropsObjectRecheive = ({obj}) => {
    const { name, age, city, country, zip, continent} = obj;
    return (
        <div>
            <h1 className="bg-orange-200">object recheive</h1>
            <ul className="list-disc pl-5 card border border-amber-100">
                <li>player name: {name}</li>
                <li>age: {age}</li>
                <li>city: {city}</li>
                <li>country: {country}</li>
                <li>zip: {zip}</li>
                <li>continent: {continent}</li>
            </ul>
        </div>
    );
};

export default PropsObjectRecheive;