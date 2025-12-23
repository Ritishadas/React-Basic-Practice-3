import { useState } from "react";

const App = () => {
  const [user, setUser] = useState("Ritisha");
  const age = 100;

  const tab = () => {
    setUser("Meow 😺");
  };

  return (
    <div>
      hello i am {user} and my age is {age}
      <br />
      <button onClick={tab}>change user</button>
    </div>
  );
};
export default App;



