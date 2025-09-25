import { Suspense, useState } from "react";
import "./App.css";
import Costomer from "./Component/Costomer/Costomer";
import Counter from "./Component/Counter/Counter";
// import Counter from "./Component/Counter/Counter";
import Navbar from "./Component/Navbar/Navbar";
import { ToastContainer } from "react-toastify";

const CoustomerData = async () => {
  const Coustomors = await fetch("/Coustomors.json");
  return Coustomors.json();
};
const Coustomerdat = CoustomerData();
function App() {
  const [Selecte, SetSelect] = useState([]);
  // console.log(Selecte);
  const [Count, SetCount] = useState(0);
  console.log(Count);
  return (
    <>
      <Navbar></Navbar>
      {/* <Counter></Counter> */}
      <Counter Count={Count}></Counter>
      <Suspense
        fallback={<span className="loading loading-spinner text-error"></span>}
      >
        <Costomer
          Count={Count}
          SetCount={SetCount}
          Selecte={Selecte}
          SetSelect={SetSelect}
          Coustomerdat={Coustomerdat}
        ></Costomer>
      </Suspense>
      <ToastContainer />
    </>
  );
}

export default App;
