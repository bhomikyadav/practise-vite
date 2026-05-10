import Navbar from "./components/Common/Navbar";

import "./App.css";
import CountButton from "./components/Task/CountButton";
import ToggleButton from "./components/Task/ToggleButton";
import NameChange from "./components/Task/NameChange";

function App() {
  return (
    <>
      <div className="container">
        <Navbar title="Testing" username="Bhomik" />
        <CountButton />
        <ToggleButton/>
        <NameChange/>
      </div>
    </>
  );
}

export default App;
