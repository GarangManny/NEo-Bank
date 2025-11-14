import { BeatLoader } from "react-spinners";
import React from "react";
import { useLoader } from "../../hooks/useLoader";

export const Loader = () => {
  const { loader } = useLoader();

  return (
    <div
      style={{
        display: loader ? "flex" : "none",
        justifyContent: "center",
        alignItems: "center",
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: "rgba(255, 255, 255, 0.55)",
        backdropFilter: "blur(4px)",
        zIndex: 9999,
      }}
    >
      <BeatLoader color="#1c7ed6" size={24} />
    </div>
  );
};
