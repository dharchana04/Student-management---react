import { useState } from "react";

function Student() {
    const [count, setCount] = useState(100);

    const increase = () => {
        setCount(count + 200);
    };

    return (
        <>
            <h2>{count}</h2>

            <h1>This is data from student </h1>

            <button onClick={increase}>Add</button>

            <p>{count}</p>

            <button onClick={() => setCount(count - 20)}>
                Decrease
            </button>
        </>
    );
}

export default Student;
