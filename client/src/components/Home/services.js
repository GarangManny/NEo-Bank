import React from "react";
import { Container, Row, Col } from "react-bootstrap";

function Services() {
  const serviceHead = {
    textAlign: "center",
    fontSize: "28px",
    fontWeight: "bold",
    marginBottom: "20px",
  };

  const servicesWrapper = {
    display: "flex",
    justifyContent: "center",
  };

  const grid = {
    maxWidth: "600px",
  };

  const gridRow = {
    marginBottom: "10px",
    textAlign: "center",
  };

  const serviceCol = {
    padding: "15px",
    background: "#eee",
    borderRadius: "8px",
    margin: "5px",
    cursor: "pointer",
    fontWeight: "600",
  };

  const linkStyle = {
    textDecoration: "none",
    color: "black",
  };

  return (
    <div data-testid="service-test">
      <div style={{ height: "100px" }}></div>
      <div>
        <h2 style={serviceHead}>Our Services</h2>
        <div style={servicesWrapper}>
          <Container fluid style={grid}>
            <Row style={gridRow}>
              <Col style={serviceCol}><a href="/" style={linkStyle}>FD</a></Col>
              <Col style={serviceCol}><a href="/" style={linkStyle}>INSURANCE</a></Col>
              <Col style={serviceCol}><a href="/" style={linkStyle}>RTGS</a></Col>
            </Row>
            <Row style={gridRow}>
              <Col style={serviceCol}><a href="/" style={linkStyle}>GOLD</a></Col>
              <Col style={serviceCol}><a href="/" style={linkStyle}>RECHARGE</a></Col>
              <Col style={serviceCol}><a href="/" style={linkStyle}>NEFT</a></Col>
            </Row>
            <Row style={gridRow}>
              <Col style={serviceCol}><a href="/" style={linkStyle}>LOANS</a></Col>
              <Col style={serviceCol}><a href="/" style={linkStyle}>PAYMENTS</a></Col>
              <Col style={serviceCol}><a href="/" style={linkStyle}>SIP</a></Col>
            </Row>
          </Container>
        </div>
        <div style={{ height: "50px" }}></div>
      </div>
    </div>
  );
}
export default Services;
