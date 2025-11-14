import { useState } from "react";
import { AiOutlineSearch } from "react-icons/ai";

export default function App() {
  const [search, setSearch] = useState("");
  const [hideInput, setHideInput] = useState(false);

  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f5f5",
        flexDirection: "column"
      }}
    >
      <div
        style={{
          width: "300px",
          padding: "20px",
          borderRadius: "10px",
          background: "white",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        }}
      >
        <h2
          onClick={() => setHideInput(!hideInput)}
          style={{
            cursor: "pointer",
            textAlign: "center",
            color: "#4094ec",
            margin: "0 0 15px",
            fontWeight: "bold"
          }}
        >
          SEARCH
        </h2>

        <div
          style={{
            display: hideInput ? "none" : "flex",
            alignItems: "center",
            border: "1px solid #ccc",
            borderRadius: "5px",
            padding: "5px 8px"
          }}
        >
          <AiOutlineSearch
            style={{
              fontSize: "20px",
              marginRight: "8px",
              color: "#666"
            }}
          />

          <input
            type="text"
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              border: "none",
              outline: "none",
              width: "100%",
              fontSize: "14px"
            }}
          />
        </div>
      </div>
    </div>
  );
}
