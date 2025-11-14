import React from "react";
import Button from 'react-bootstrap/Button';
import { Link } from "react-router-dom";
import { BsArrowLeft } from "react-icons/bs";

export const CreateAccountPopup = ({ getBackStyle }) => {

    return (
        <div
            style={{
                width: "90%",
                maxWidth: "500px",
                background: "#fff",
                margin: "60px auto",
                borderRadius: "12px",
                padding: "25px 20px",
                boxShadow: "0 0 15px rgba(0,0,0,0.15)",
                textAlign: "center"
            }}
        >

            <div style={{
                fontSize: "24px",
                fontWeight: "bold",
                fontFamily: "sans-serif",
                marginBottom: "20px"
            }}>
                <h2 style={{ margin: 0 }}>Pick an Account Type</h2>
            </div>

            {/* SAVINGS */}
            <Link to={"/CreateSavingsAccount"} style={{ textDecoration: "none" }}>
                <Button
                    variant="success"
                    style={{
                        width: "85%",
                        margin: "8px 0",
                        padding: "10px",
                        fontWeight: "bold",
                        fontSize: "16px"
                    }}
                >
                    SAVINGS ACCOUNT
                </Button>
            </Link>

            {/* SALARY */}
            <Link to={"/CreateSalaryAccount"} style={{ textDecoration: "none" }}>
                <Button
                    variant="success"
                    style={{
                        width: "85%",
                        margin: "8px 0",
                        padding: "10px",
                        fontWeight: "bold",
                        fontSize: "16px"
                    }}
                >
                    SALARY ACCOUNT
                </Button>
            </Link>

            {/* CURRENT */}
            <Link to={"/CreateCurrentAccount"} style={{ textDecoration: "none" }}>
                <Button
                    variant="success"
                    style={{
                        width: "85%",
                        margin: "8px 0",
                        padding: "10px",
                        fontWeight: "bold",
                        fontSize: "16px"
                    }}
                >
                    CURRENT ACCOUNT
                </Button>
            </Link>

            {/* BACK BUTTON */}
            <div
                onClick={(e) => getBackStyle(e)}
                style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    fontWeight: "bold",
                    fontSize: "18px",
                    cursor: "pointer",
                    marginTop: "20px",
                    color: "#333"
                }}
            >
                <BsArrowLeft style={{ marginRight: "8px" }} />
                Back
            </div>

        </div>
    );
};
