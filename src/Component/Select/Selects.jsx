import React from "react";
import Selected from "./Selected";
import Resolved from "../Resolved/Resolved";

const Selects = ({
  Selecte,
  setResolve,
  ResolveCount,
  SetCount,
  Count,
  handalbtn,
  setResolved,
  Resolve,
}) => {
  //   console.log(Selecte);
  return (
    <div>
      <p>Select a ticket to add to Task Status</p>
      <div>
        {Selecte.map((item) => (
          <Selected
            key={item.customer}
            itemSeleCted={item}
            ResolveCount={ResolveCount}
            setResolve={setResolve}
            Count={Count}
            SetCount={SetCount}
            handalbtn={handalbtn}
            setResolved={setResolved}
            Resolve={Resolve}
          ></Selected>
        ))}
      </div>
      <div>
        <h1>Resolved Task</h1>
        <p>No resolved tasks yet.</p>
      </div>
    </div>
  );
};

export default Selects;
