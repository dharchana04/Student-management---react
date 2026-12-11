import axios from "axios";
import { useEffect, useState } from "react";

function Apiinteg() {
  const [users, setUsers] = useState([]);
  const [loader, setLoader] = useState(true);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        console.log(response);
        setUsers(response.data);
        setLoader(false);
      })
      .catch((error) => {
        console.log("Error occurred:", error);
        setLoader(false);
      });
  }, []);

  if (loader) {
    return <h2>Loading...</h2>;
  }

  return (
    <>
      <h1>This is the content from API component</h1>
      <div>
        {users.map((user) => (
          <li key={user.id}>
            <p>
              {user.name} - {user.email} - {user.phone}
            </p>
          </li>
        ))}
      </div>
    </>
  );
}

export default Apiinteg;