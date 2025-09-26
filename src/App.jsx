import { Suspense, useState, useEffect } from "react";
import "./App.css";
import Costomer from "./Component/Costomer/Costomer";
import Counter from "./Component/Counter/Counter";
import Navbar from "./Component/Navbar/Navbar";
import { toast, ToastContainer } from "react-toastify";
import Foot from "./Component/Footer/Foot";

const CoustomerData = async () => {
  const Coustomors = await fetch("/Coustomors.json");
  return Coustomors.json();
};

function App() {
  const [Selecte, SetSelect] = useState([]);
  const [Resolve, setResolved] = useState([]);
  const [Count, SetCount] = useState(0);
  const [ResolveCount, setResolve] = useState(0);
  const [Coustomerdat, setCoustomerdat] = useState([]);

  // Fetch customer data on mount
  useEffect(() => {
    CoustomerData().then((data) => setCoustomerdat(data));
  }, []);

  const handalbtn = (ticket) => {
    // Remove from Selecte (Task Status)
    const updatedSelecte = Selecte.filter((t) => t.id !== ticket.id);

    // Add to Resolve (Resolved List)
    const updatedResolve = [...Resolve, ticket];

    // Update counts
    const updatedCount = Count > 0 ? Count - 1 : 0;
    const updatedResolveCount = ResolveCount + 1;

    // Remove from Customer Tickets
    const updatedCoustomerdat = Coustomerdat.filter((t) => t.id !== ticket.id);

    // Set states
    SetSelect(updatedSelecte);
    setResolved(updatedResolve);
    SetCount(updatedCount);
    setResolve(updatedResolveCount);
    setCoustomerdat(updatedCoustomerdat);
    return toast.success("Completed !");
  };

  function changeStastus(id) {
    const currenrData = Coustomerdat.map((cus) =>
      cus.id === id ? { ...cus, status: "in-progress" } : cus
    );
    setCoustomerdat(currenrData);
  }

  return (
    <>
      <div className="bg-gray-100">
        <Navbar />
        <Counter Count={Count} ResolveCount={ResolveCount} />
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
            changeStastus={changeStastus}
          />
        </Suspense>
        <ToastContainer />
        <Foot></Foot>
      </div>
    </>
  );
}

export default App;
