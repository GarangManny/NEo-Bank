import React from "react";

function ServiceCard(props) {
  const { title, desc, link } = props.testprops ? props.testprops : props;

  return (
    <>
      <div
        data-testid="service-card"
        style={{
          border: "1px solid #e0e0e0",
          borderRadius: "10px",
          padding: "20px",
          width: "280px",
          margin: "10px",
          background: "#ffffff",
          textAlign: "center",
          boxShadow: "0 0 8px rgba(0,0,0,0.05)",
          transition: "0.3s",
          cursor: "pointer"
        }}
        onMouseEnter={(e) => {
          e.target.style.boxShadow = "0 0 12px rgba(0,0,0,0.1)";
        }}
        onMouseLeave={(e) => {
          e.target.style.boxShadow = "0 0 8px rgba(0,0,0,0.05)";
        }}
      >
        <h4
          style={{
            margin: "0 0 10px",
            color: "#333",
            fontSize: "20px",
            fontWeight: "600"
          }}
        >
          {title}
        </h4>

        <p
          style={{
            fontSize: "14px",
            color: "#666",
            marginBottom: "20px",
            lineHeight: "1.4"
          }}
        >
          {desc}
        </p>

        <div>
          <a
            href={link}
            style={{
              textDecoration: "none",
              color: "#ffffff",
              background: "#007bff",
              padding: "8px 15px",
              borderRadius: "5px",
              fontSize: "14px",
              display: "inline-block"
            }}
          >
            Click Here
          </a>
        </div>
      </div>
    </>
  );
}

export default ServiceCard;
