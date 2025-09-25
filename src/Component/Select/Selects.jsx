import React from "react";
import Selected from "./Selected";

const Selects = ({ Selecte }) => {
  //   console.log(Selecte);
  return (
    <div className="">
      <p>Select a ticket to add to Task Status</p>
      <div>
        {Selecte.map((item) => (
          <Selected itemSeleCted={item}></Selected>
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
