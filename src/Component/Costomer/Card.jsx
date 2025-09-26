import React from "react";
import calimg from "../../assets/ri_calendar-line.png";
import { toast } from "react-toastify";
const Card = ({
  Alldata,
  SetSelect,
  Selecte,
  SetCount,
  Count,
  changeStastus,
}) => {
  //   console.log(Selecte);
  const CllickHandal = (id) => {
    changeStastus(id);
    // Prevent duplicate cards in Task Status
    if (Selecte.some((t) => t.id === Alldata.id)) {
      // Optionally show a warning or do nothing
      return;
    }
    toast.success("In-Progress !");
    SetSelect([...Selecte, Alldata]);
    const totalCount = Count + 1;
    SetCount(totalCount);
  };
  return (
    <div>
      <div
        onClick={() => CllickHandal(Alldata.id)}
        className="card p-4 bg-white shadow-md rounded-xl h-auto hover:cursor-pointer hover:scale-105 transition-all active:scle-100"
      >
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
          <h5 className="font-semibold">{Alldata.title}</h5>
          <button
            className={`font-semibold flex justify-center items-center gap-1 rounded-2xl px-3 py-1  text-sm ${
              Alldata.status === "Open" ? " bg-[#b9f8cf]" : "bg-[#feb90c64]"
            }`}
          >
            <span
              className={`w-3.5 h-3.5 rounded-full  ${
                Alldata.status === "Open" ? " bg-green-500" : "bg-[#febb0c]"
              } `}
            ></span>
            {Alldata.status}
          </button>
        </div>

        {/* Description */}
        <p className="text-gray-400 mt-2 text-sm">{Alldata.description}</p>

        {/* Footer */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 mt-3">
          <div className="flex space-x-2">
            <p className="text-gray-400">#{Alldata.id}</p>
            <h3
              className={`${
                Alldata.priority === "High" ? "text-red-500" : "text-[#febb0c]"
              }`}
            >
              {Alldata.priority}
            </h3>
          </div>
          <div className="flex flex-wrap justify-start sm:justify-center items-center gap-1 text-sm">
            <h5 className="text-gray-400">{Alldata.customer}</h5>
            <img className="w-4 h-4" src={calimg} alt="" />
            <p>{Alldata.createdAt}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
