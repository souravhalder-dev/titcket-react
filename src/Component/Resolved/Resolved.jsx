import React from "react";

const Resolved = ({ Resolve }) => {
  return (
    <div className="">
      {Resolve.length === 0 ? (
        <p className="text-gray-400">No resolved tasks yet.</p>
      ) : (
        Resolve.map((ticket) => (
          <div
            key={ticket.id}
            className="h-[113px] w-[340px] md:p-5 p-3 shadow-md bg-green-100 rounded-md mb-4 "
          >
            <h1 className="text-left font-semibold">{ticket.title}</h1>
            <p className="text-left text-green-600 font-semibold">Complete</p>
          </div>
        ))
      )}
    </div>
  );
};

export default Resolved;
