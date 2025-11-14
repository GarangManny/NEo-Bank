import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import SocialFlow from "./socialIcons";

function Footer() {
  const ctaStyle = {
    background: "#4094ec",
    color: "white",
    textAlign: "center",
    padding: "1rem",
    fontSize: "1.25rem",
    fontWeight: 600,
  };

  const footerStyle = {
    background: "#f8fafc",
    padding: "3rem 0 2rem",
    borderTop: "1px solid #e2e8f0",
  };

  const columnHeader = {
    color: "#334155",
    fontSize: "1rem",
    marginBottom: "1rem",
    fontWeight: 600,
  };

  const linkStyle = {
    display: "block",
    color: "#64748b",
    margin: "0.4rem 0",
    fontSize: "0.9rem",
    textDecoration: "none",
  };

  const bottomStyle = {
    textAlign: "center",
    marginTop: "2rem",
    color: "#94a3b8",
    fontSize: "0.85rem",
  };

  return (
    <>
      <div style={ctaStyle}>
        JOIN THE DIGITAL REVOLUTION WITH NEO BANK
      </div>

      <footer style={footerStyle}>
        <Container>
          <Row style={{ justifyContent: "center", gap: "2rem" }}>
            <Col xs={6} md={2}>
              <h4 style={columnHeader}>Explore</h4>
              <a style={linkStyle} href="/">Investor Relations</a>
              <a style={linkStyle} href="/">Safe Banking</a>
              <a style={linkStyle} href="/">Regulatory Disclosures</a>
            </Col>

            <Col xs={6} md={2}>
              <h4 style={columnHeader}>Tools</h4>
              <a style={linkStyle} href="/">Loan Calculators</a>
              <a style={linkStyle} href="/">Charges & Rates</a>
              <a style={linkStyle} href="/">Service Fees</a>
            </Col>

            <Col xs={6} md={2}>
              <h4 style={columnHeader}>Support</h4>
              <a style={linkStyle} href="/">Customer Care</a>
              <a style={linkStyle} href="/">Complaints</a>
              <a style={linkStyle} href="/">FAQs</a>
            </Col>

            <Col xs={6} md={2}>
              <h4 style={columnHeader}>Social</h4>
              <SocialFlow />
            </Col>
          </Row>

          <Row>
            <Col style={bottomStyle}>
              © {new Date().getFullYear()} Tajiir • All Rights Reserved
            </Col>
          </Row>
        </Container>
      </footer>
    </>
  );
}

export default Footer;
