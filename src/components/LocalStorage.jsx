
import { useState } from "react";

function LocalStorage() {
    const [value1, setValue1] = useState("");
    const [value2, setValue2] = useState("");

    const handleChange = (e) => {
        setValue1(e.target.value);
    };

    const save = () => {
        if (value1) {
            localStorage.setItem("keyofDemo", value1);
            alert("Value saved successfully!");
        }
    };

    const view = () => {
        let a = localStorage.getItem("keyofDemo");

        if (a) {
            setValue2(a);
        }
    };

    return (
        <>
            <p>This is from Local Storage</p>

            <input
                type="text"
                placeholder="Enter value...."
                value={value1}
                onChange={handleChange}
            />

            <button onClick={save}>Save to LocalStorage</button>

            <h2>Values from Local Storage</h2>

            <button onClick={view}>View Value</button>

            <p>{value2}</p>
        </>
    );
}

export default LocalStorage;
