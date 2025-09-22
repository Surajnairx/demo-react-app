import { useState } from "react";
import reactAssetLogo from "./assets/react.svg";
import viteAssetLogo from "/vite.svg";
import Component from "./assets/Component";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const reactDescription = ["Fundamental", "Crucial", "Core"];

  function genRandomNumber(max) {
    return Math.floor(Math.random() * (max + 1));
  }

  function Header() {
    return (
      <>
        <div>
          <a href="https://vitejs.dev" target="_blank">
            <img src={viteAssetLogo} className="logo" alt="Vite logo" />
          </a>
          <a href="https://react.dev" target="_blank">
            <img src={reactAssetLogo} className="logo react" alt="React logo" />
          </a>
        </div>
        <h1>
          Generating Random React Concepts :{" "}
          {reactDescription[genRandomNumber(2)]}
        </h1>
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
      <ul>
        <Component name="Rinzler" age="100" />
        <Component name="Rinzler" age="100" />
        <Component name="Rinzler" age="100" />
        <Component name="Rinzler" age="100" />
        <Component name="Rinzler" age="100" />
        <Component name="Rinzler" age="100" />
      </ul>
    </>
  );
}

export default App;
