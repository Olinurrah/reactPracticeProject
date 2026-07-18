
const EventLearning = () => {
    function handleSubmit(e) {
        e.preventDefault();
        console.log("Form submitted",e.target.value);
    }
    function handleHover(e) {
        console.log(e.target.value);
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="enter your name" />
                <input type="text" placeholder="enter your address" />
                <button type="submit">Submit</button>
            </form>
            {/* <button onClick={handleHover}>Hover me</button> */}
        </div>
    );
};

export default EventLearning;