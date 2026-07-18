import PropsObjectRecheive from "./PropsObjectRecheive";

const obj = {
    id : 1,
    name: "John",
    age: 30,
    city: "New York",
    country: "USA",
    zip: "10001",
    continent: "North America"
}
const PropsObject = () => {
    return (
        <div>
            <PropsObjectRecheive className="border p-4 bg-amber-400" obj={obj} />
        </div>
    );
};

export default PropsObject;