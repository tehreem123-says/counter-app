import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { decrement, increment } from "../../redux/ducks/counter";

export const Counter = () => {
  const reduxCount = useSelector((state) => state?.counter?.count);
  const dispatch = useDispatch();

  const incrementHandler = () => {
    dispatch(increment());
  };
  const decrementHandler = () => {
    dispatch(decrement());
  };

  return (
    <div style={{ backgroundColor: "grey" }}>
      <h2>counter is count </h2>
      <div style={{ display: "flex", alignItems: "center" }}>
        <button onClick={incrementHandler}> increment</button>
        <button onClick={decrementHandler}> decrement</button>
      </div>
    </div>
  );
};
export default Counter;
