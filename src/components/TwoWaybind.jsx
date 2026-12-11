
import { useEffect, useState } from "react";

function TwoWaybind() {
    const [name, setName] = useState("");

    const handlechange = (e) => {
        console.log(e);
        setName(e.target.value);
    };

    useEffect(() => {
        console.log("Updated Name is:", name);
    }, [name]);

    return (
        <>
            <p>This is from two-way binding....</p>

            <input
                type="text"
                name="val"
                id="val"
                value={name}
                onChange={handlechange}
            />

            <h1>{name}</h1>
        </>
    );
}

export default TwoWaybind;
