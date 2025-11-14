import React from "react";
import { Container, Nav, Navbar } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { AiOutlineSearch } from "react-icons/ai";
import logo from "../../assests/img/logo.png";
import Noty from "./Noty";
import { useAuthContext } from "../../hooks/useAuthContext";
import { useLoader } from "../../hooks/useLoader";

function NavBar({ setnotOn }) {
  const { username, dispatch } = useAuthContext();
  const { setLoader } = useLoader();
  const navigate = useNavigate();

  const triggerNoty = () => {
    setnotOn && setnotOn({ display: "block" });
  };

  const handleLogout = () => {
    setLoader(true);
    setTimeout(() => {
      dispatch({ type: "LOGOUT" });
      navigate("/");
      window.location.reload();
      setLoader(false);
    }, 1000);
  };

  return (
    <Navbar
      expand="lg"
      style={{
        background: "#ffffffd9",
        backdropFilter: "blur(8px)",
        borderBottom: "1px solid #e5e7eb",
        padding: "0.6rem 0",
      }}
    >
      <Container style={{ maxWidth: "95%" }}>
        <Navbar.Brand as={Link} to="/" style={{ display: "flex", alignItems: "center" }}>
          <img src={logo} alt="logo" style={{ width: "42px", marginRight: "8px" }} />
          <span style={{ fontSize: "1.4rem", fontWeight: 700, color: "#1c7ed6" }}>
            Tajiir
          </span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav
            className="ms-auto"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1.4rem",
              fontSize: "1rem",
            }}
          >
            <Link to="/" style={linkStyle}>Home</Link>
            <Link to="/Services" style={linkStyle}>Services</Link>
            {!username && <Link to="/Dashboard" style={linkStyle}>Dashboard</Link>}

            {username ? (
              <span onClick={handleLogout} style={linkStyle}>Logout</span>
            ) : (
              <Link to="/Login" style={linkStyle}>Login</Link>
            )}

            <span onClick={triggerNoty} style={{ cursor: "pointer" }}>
              <Noty width={"20px"} color={"#111"} />
            </span>

            <Link to="/Contact-us" style={pillButton}>
              Contact
            </Link>

            <Link to="#" style={iconButton}>
              <AiOutlineSearch size={20} />
            </Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

const linkStyle = {
  textDecoration: "none",
  color: "#475569",
  fontWeight: 500,
};

const pillButton = {
  textDecoration: "none",
  color: "#fff",
  background: "#1c7ed6",
  padding: "6px 14px",
  borderRadius: "20px",
  fontSize: "0.9rem",
  fontWeight: 500,
};

const iconButton = {
  border: "1px solid #e2e8f0",
  borderRadius: "8px",
  padding: "4px 6px",
  color: "#334155",
};

export default NavBar;
