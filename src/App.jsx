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
  const [Resolve, setResolved] = useState([]);
  console.log(Resolve);
  const [Count, SetCount] = useState(0);
  const [ResolveCount, setResolve] = useState(0);
  // console.log(Count);
  const handalbtn = () => {
    setResolved([...Resolve, Selecte]);
    const TotalResolve = ResolveCount + 1;
    const TotalCount = Count - 1;
    if (TotalCount < 0) {
      return "";
    }
    setResolve(TotalResolve);
    SetCount(TotalCount);
  };
  return (
    <>
      <Navbar></Navbar>
      {/* <Counter></Counter> */}
      <Counter Count={Count} ResolveCount={ResolveCount}></Counter>
      <Suspense
        fallback={
          <span className="loading loading-spinner text-error flex justify-self-center mt-10"></span>
        }
      >
        <Costomer
          Count={Count}
          SetCount={SetCount}
          Selecte={Selecte}
          SetSelect={SetSelect}
          Coustomerdat={Coustomerdat}
          ResolveCount={ResolveCount}
          setResolve={setResolve}
          handalbtn={handalbtn}
          setResolved={setResolved}
          Resolve={Resolve}
        ></Costomer>
      </Suspense>
      <ToastContainer />
    </>
  );
}

export default App;
