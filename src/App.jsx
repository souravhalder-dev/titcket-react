import { Suspense } from "react";
import "./App.css";
import Costomer from "./Component/Costomer/Costomer";
import Counter from "./Component/Counter/Counter";
// import Counter from "./Component/Counter/Counter";
import Navbar from "./Component/Navbar/Navbar";

const CoustomerData = async () => {
  const Coustomors = await fetch("/Coustomors.json");
  return Coustomors.json();
};

function App() {
  const Coustomerdat = CoustomerData();
  return (
    <>
      <Navbar></Navbar>
      {/* <Counter></Counter> */}
      <Counter></Counter>
      <Suspense
        fallback={<span className="loading loading-spinner text-error"></span>}
      >
        <Costomer Coustomerdat={Coustomerdat}></Costomer>
      </Suspense>
    </>
  );
}

export default App;
