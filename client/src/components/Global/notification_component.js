import Notification from "../../assests/data/notification";
import React from "react";

const NotiComp = ({ notOn }) => {
  return (
    <div
      style={{
        display: notOn.display,
        position: "absolute",
        top: "70px",
        right: "20px",
        width: "300px",
        maxHeight: "350px",
        overflowY: "auto",
        background: "rgba(255,255,255,0.85)",
        backdropFilter: "blur(6px)",
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
        borderRadius: "12px",
        zIndex: 2000,
        padding: "10px",
      }}
    >
      {Notification.map((item) => (
        <div
          key={item.id}
          style={{
            padding: "10px",
            borderBottom: "1px solid rgba(0,0,0,0.08)",
            fontSize: "14px",
            display: "flex",
            flexDirection: "column",
            gap: "4px",
          }}
        >
          <div>{item.content}</div>

          <a
            href="/"
            style={{
              textDecoration: "none",
              fontSize: "13px",
              color: "#1c7ed6",
              fontWeight: 500,
              alignSelf: "flex-start",
            }}
          >
            Know More →
          </a>
        </div>
      ))}
    </div>
  );
};

export default NotiComp;
