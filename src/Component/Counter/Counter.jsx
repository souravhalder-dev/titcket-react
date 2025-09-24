import React from "react";
import Container from "../Container/Container";
const Counter = () => {
  return (
    <div>
      <Counter>
        <div>
          <div className="h-[250px] w-[708px] flex-col flex justify-center items-center bg-amber-200">
            <h3>In-Progress</h3>
            <p>0</p>
          </div>
          <div className="h-[250px] w-[708px] flex-col flex justify-center items-center bg-amber-200">
            <h3>Resolved</h3>
            <p>0</p>
          </div>
        </div>
      </Counter>
    </div>
  );
};

export default Counter;
