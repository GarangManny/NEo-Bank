import React, { useState } from "react";
import Slideshow from "./HomeSlider";
import NotiComp from "../Global/notification_component";
import { CreateAccountPopup } from "../Accounts/CreateAccountPopUp";

function HomeBody({ notOn, setnotOn }) {
  const [sheetOpen, setSheetOpen] = useState(false);

  const toggleSheet = () => setSheetOpen(!sheetOpen);
  const hideNoti = () => setnotOn({ display: "none" });

  return (
    <>
      {/* Notification dropdown */}
      <NotiComp notOn={notOn} />

      {/* Invisible click-catcher */}
      <div
        style={{ width: "100%", height: "80px" }}
        onClick={hideNoti}
      ></div>

      {/* Bottom Sheet Overlay */}
      {sheetOpen && (
        <div
          onClick={toggleSheet}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.4)",
            zIndex: 999,
          }}
        ></div>
      )}

      {/* Bottom Sheet Content */}
      <div
        style={{
          position: "fixed",
          left: 0,
          right: 0,
          bottom: sheetOpen ? 0 : "-60%",
          height: "55%",
          background: "#fff",
          borderTopLeftRadius: "14px",
          borderTopRightRadius: "14px",
          padding: "16px",
          boxShadow: "0 -6px 12px rgba(0,0,0,0.15)",
          transition: "all 0.3s ease",
          zIndex: 1000,
          overflowY: "auto",
        }}
      >
        <CreateAccountPopup getBackStyle={toggleSheet} />
      </div>

      {/* Main Content */}
      <div
        style={{
          opacity: sheetOpen ? "0.6" : "1",
          transition: "opacity 0.3s",
          padding: "0 6%",
        }}
        onClick={hideNoti}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "20px",
            gap: "20px",
          }}
        >
          {/* Left text section */}
          <div style={{ flex: "1 1 380px", maxWidth: "550px" }}>
            {/*<div
              style={{
                fontSize: "38px",
                fontWeight: 700,
                marginBottom: "10px",
                color: "#222",
              }}
            >
              Say Hello,
            </div>*/}

            <div
              style={{
                fontSize: "22px",
                fontWeight: 500,
                marginBottom: "16px",
                color: "#444",
                lineHeight: "1.4",
              }}
            >
              YOUR DIGITAL BANKING COMPANION
            </div>

            <p
              style={{
                color: "#555",
                lineHeight: "1.5",
                fontSize: "16px",
                maxWidth: "500px",
              }}
            >
              Open an instant mobile savings account and enjoy real-time
              transfers, payments, rewards, and more. No minimum balance. No
              paperwork.
            </p>

            {/* CTA Button */}
            <button
              onClick={toggleSheet}
              style={{
                marginTop: "28px",
                padding: "12px 26px",
                background: "#0b74e0",
                color: "#fff",
                fontWeight: 600,
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "16px",
                boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
              }}
            >
              Get Started
            </button>
          </div>

          {/* Right slider */}
          <div style={{ flex: "1 1 320px" }}>
            <Slideshow />
          </div>
        </div>

        {/* Scroll-to-top 
        <div
          style={{
            marginTop: "50px",
            textAlign: "center",
          }}
        >
           <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            style={{
              padding: "10px 20px",
              borderRadius: "6px",
              border: "1px solid #ccc",
              background: "#fafafa",
              cursor: "pointer",
              fontSize: "14px",
            }
          >
            Scroll to Top
          </button>
        </div>*/}
      </div>
    </>
  );
}

export default HomeBody;
