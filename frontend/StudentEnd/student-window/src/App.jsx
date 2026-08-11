import NavBar from "./Components/NavBar";
import {useState} from "react";
function App(){
  const [darkMode, setDarkMode] = useState(false);

  return(
    <>
      <div className={darkMode ? "dark-mode" : "light-mode"}>
        <NavBar darkMode={darkMode} setDarkMode={setDarkMode}/>
  
      </div>
    </>
  );
};

export default App