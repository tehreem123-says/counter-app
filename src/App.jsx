import { useState } from "react";
import "./App.css";
import { Counter } from "./components";
import { useSelector } from "react-redux";

function App() {
  const count = useSelector((state) => state?.counter?.count);

  return (
    <>
      <div style={{ backgroundColor: "red" }}>
        <h1>Redus</h1>
        <p>Count is{count}</p>
        <Counter />
      </div>
    </>
  );
}

export default App;
