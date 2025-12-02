import React from "react";
import style from "./loading.module.css";
export default function loading() {
  return (
    <div className="flex justify-center items-center h-[600px] ">
      <span className={`${style.loader}`}></span>
    </div>
  );
}
