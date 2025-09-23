import reactAssetLogo from "./assets/react.svg";
import viteAssetLogo from "/vite.svg";
import Component from "./components/Component";
import { data } from "./data/data";
import "./App.css";
import Button from "./components/Button";

function App() {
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

      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
      <ul style={{ display: "flex", gap: "2rem" }}>
        <Component {...data[0]} />
        <Component
          title={data[1].title}
          description={data[1].description}
          image={data[1].image}
        />
        <Component
          title={data[2].title}
          description={data[2].description}
          image={data[2].image}
        />
        <Component
          title={data[3].title}
          description={data[3].description}
          image={data[3].image}
        />
        <Component
          title={data[4].title}
          description={data[4].description}
          image={data[4].image}
        />
      </ul>
      <div
        style={{
          display: "flex",
          gap: "2rem",
          justifyContent: "space-around",
        }}
      >
        <Button>Component</Button>
        <Button>Component</Button>
        <Button>Component</Button>
        <Button>Component</Button>
        <Button>Component</Button>
      </div>
    </>
  );
}

export default App;
