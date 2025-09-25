import React from "react";

const Resolved = ({ Resolve }) => {
  return (
    <div>
      {Resolve.length === 0 ? (
        <p>No resolved tasks yet.</p>
      ) : (
        Resolve.map((ticket) => (
          <div
            key={ticket.id}
            className="h-[113px] w-[340px] md:p-5 p-3 shadow-md bg-white rounded-md mb-4"
          >
            <h1 className="text-center font-semibold">{ticket.title}</h1>
            <p className="text-center text-green-600">Resolved</p>
          </div>
        ))
      )}
    </div>
  );
};

export default Resolved;
