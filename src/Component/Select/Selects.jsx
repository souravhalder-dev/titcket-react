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
  return (
    <div>
      {Selecte.length === 0 && (
        <p className="text-gray-400">Select a ticket to add to Task Status</p>
      )}

      {/* Unresolved (selected) cards */}
      {Selecte.length > 0 && (
        <div>
          {Selecte.map((item) => (
            <Selected
              key={item.id}
              itemSeleCted={item}
              ResolveCount={ResolveCount}
              setResolve={setResolve}
              Count={Count}
              SetCount={SetCount}
              handalbtn={handalbtn}
              setResolved={setResolved}
              Resolve={Resolve}
            />
          ))}
        </div>
      )}

      {/* Resolved cards always shown below */}
      <div className="mt-5">
        <h1 className="font-semibold text-xl mb-2">Resolved Task</h1>
        <Resolved Resolve={Resolve} />
      </div>
    </div>
  );
};

export default Selects;
