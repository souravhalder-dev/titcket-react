import React from "react";

import Card from "./Card";

import Selects from "../Select/Selects";
const Costomer = ({
  Coustomerdat,
  SetSelect,
  Selecte,
  SetCount,
  Count,
  setResolve,
  ResolveCount,
  handalbtn,
  setResolved,
  Resolve,
  changeStastus,
}) => {
  const Datas = Coustomerdat;
  //   console.log(Datas);
  return (
    <div>
      <div className=" p-4 max-w-[1600px] h-full mx-auto  bg-gray-100">
        <div className=" flex flex-col md:flex-row gap-5 ">
          <div className=" rounded-md h-full flex-1">
            <h1 className="mb-4 font-semibold text-xl">Customer Tickets</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 flex-1 gap-5 h-full flex-row">
              {Datas.map((Data) => (
                <Card
                  key={Data.id}
                  Selecte={Selecte}
                  Count={Count}
                  SetCount={SetCount}
                  SetSelect={SetSelect}
                  Alldata={Data}
                  changeStastus={changeStastus}
                ></Card>
              ))}
            </div>
          </div>

          <div className="w-[358px] h-full  md:p-4">
            <h1 className=" font-semibold text-xl mb-2">Task Status</h1>

            <Selects
              Selecte={Selecte}
              ResolveCount={ResolveCount}
              setResolve={setResolve}
              Count={Count}
              SetCount={SetCount}
              handalbtn={handalbtn}
              setResolved={setResolved}
              Resolve={Resolve}
            >
              {" "}
            </Selects>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Costomer;
