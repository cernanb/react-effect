import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import Resizer from "./Resizer";
import Home from "./Home";
import Swapi from "./Swapi";
import Form from "./Form";

function App() {
  const [activePage, setActivePage] = useState("home");

  return (
    <>
      <ul>
        <li>
          <button
            onClick={() => {
              setActivePage("home");
            }}
          >
            Home
          </button>
        </li>
        <li>
          <button
            onClick={() => {
              setActivePage("resizer");
            }}
          >
            Resizer
          </button>
        </li>
        <li>
          <button
            onClick={() => {
              setActivePage("swapi");
            }}
          >
            Swapi
          </button>
        </li>
        <li>
          <button
            onClick={() => {
              setActivePage("form");
            }}
          >
            Form
          </button>
        </li>
      </ul>
      {activePage === "home" && <Home />}
      {activePage === "resizer" && <Resizer />}
      {activePage === "swapi" && <Swapi />}
      {activePage === "form" && <Form />}
    </>
  );
}

export default App;
