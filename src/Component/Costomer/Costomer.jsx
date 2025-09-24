import React from "react";

import Card from "./Card";
import { use } from "react";
const Costomer = ({ Coustomerdat }) => {
  const Datas = use(Coustomerdat);
  console.log(Datas);
  return (
    <div className="pt-[80px] flex flex-col md:flex-row gap-5 max-w-[1600px] mx-auto p-4 bg-gray-100">
      <div className="grid grid-cols-1 md:grid-cols-2 flex-1 gap-5">
        {Datas.map((Data) => (
          <Card Alldata={Data}></Card>
        ))}
      </div>
      <div className="w-[358px] h-full border">
        <h1>hi all</h1>
      </div>
    </div>
  );
};

export default Costomer;
