import React from "react";
import { Alert } from "@mui/lab";
import { Link } from "react-router-dom";

const AccessAlert = ({ dashboardEnable, setDashboardEnable }) => {
  const close = () => {
    setDashboardEnable({ display: "none" });
  };

  return (
    <div
      onClick={close}
      style={{
        display: dashboardEnable.display,
        position: "fixed",
        zIndex: 2000,
        top: 0,
        left: 0,
        width: "100%",
        height: "100vh",
        backgroundColor: "rgba(0,0,0,0.4)",
        backdropFilter: "blur(3px)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "sans-serif",
        cursor: "pointer",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ cursor: "default" }}
      >
        <Alert
          variant="filled"
          severity="info"
          style={{
            width: "360px",
            minHeight: "180px",
            borderRadius: "16px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
            fontSize: "18px",
            lineHeight: "26px",
            padding: "20px",
            boxShadow: "0 4px 14px rgba(0,0,0,0.25)",
          }}
        >
          <Link
            to={"/login"}
            style={{
              color: "white",
              fontWeight: "600",
              letterSpacing: "0.3px",
              textDecoration: "none",
            }}
          >
            To check your Dashboard, kindly Login
          </Link>
        </Alert>
      </div>
    </div>
  );
};

export default AccessAlert;
