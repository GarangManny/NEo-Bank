import React, { useState } from "react";
import people from "../../assests/data/data";
import { Button } from "react-bootstrap";
import { FaChevronLeft, FaChevronRight, FaQuoteRight } from "react-icons/fa";

function ReviewSlider() {
  const [index, setIndex] = useState(0);
  const { name, job, image, text } = people[index];

  const checkNumber = (number) => {
    if (number > people.length - 1) return 0;
    if (number < 0) return people.length - 1;
    return number;
  };

  const nextPerson = () =>
    setIndex((index) => checkNumber(index + 1));

  const prevPerson = () =>
    setIndex((index) => checkNumber(index - 1));

  const randomPerson = () => {
    let randomNumber = Math.floor(Math.random() * people.length);
    if (randomNumber === index) randomNumber = index + 1;
    setIndex(checkNumber(randomNumber));
  };

  // ---------- styles ----------
  const wrapperStyle = {
    width: "90%",
    maxWidth: "420px",
    backgroundColor: "#fff",
    margin: "50px auto",
    padding: "26px 20px",
    borderRadius: "12px",
    textAlign: "center",
    fontFamily: "sans-serif",
    boxShadow: "0 0 15px rgba(0,0,0,0.10)",
  };

  const imageContainerStyle = {
    width: "140px",
    height: "140px",
    borderRadius: "50%",
    margin: "0 auto 16px auto",
    position: "relative",
    overflow: "hidden",
  };

  const imageStyle = {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    borderRadius: "50%",
  };

  const quoteIconStyle = {
    position: "absolute",
    bottom: "-5px",
    right: "-5px",
    backgroundColor: "#0dcaf0",
    color: "#fff",
    borderRadius: "50%",
    padding: "8px",
    fontSize: "14px",
  };

  const nameStyle = {
    fontSize: "20px",
    fontWeight: "700",
    marginBottom: "4px",
  };

  const jobStyle = {
    fontSize: "16px",
    color: "#0dcaf0",
    marginBottom: "12px",
    fontWeight: "600",
  };

  const textStyle = {
    fontSize: "15px",
    marginBottom: "20px",
    lineHeight: "1.4",
    color: "#444",
  };

  const buttonContainerStyle = {
    display: "flex",
    justifyContent: "center",
    gap: "22px",
    marginBottom: "18px",
  };

  const navButtonStyle = {
    background: "transparent",
    border: "none",
    fontSize: "20px",
    cursor: "pointer",
  };

  const randomBtnStyle = {
    padding: "10px 18px",
    fontWeight: "600",
  };

  // ---------- render ----------
  return (
    <div style={wrapperStyle}>
      <div style={imageContainerStyle}>
        <img src={image} alt={name} style={imageStyle} />
        <span style={quoteIconStyle}>
          <FaQuoteRight />
        </span>
      </div>

      <h4 style={nameStyle}>{name}</h4>
      <p style={jobStyle}>{job}</p>
      <p style={textStyle}>{text}</p>

      <div style={buttonContainerStyle}>
        <button onClick={prevPerson} style={navButtonStyle}>
          <FaChevronLeft />
        </button>
        <button onClick={nextPerson} style={navButtonStyle}>
          <FaChevronRight />
        </button>
      </div>

      <Button variant="info" style={randomBtnStyle} onClick={randomPerson}>
        Surprise Me!
      </Button>
    </div>
  );
}

export default ReviewSlider;
