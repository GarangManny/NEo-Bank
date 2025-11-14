// src/Screens/Login.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import NavBar from "../components/Global/header";
import Footer from "../components/Global/Footer";
import NotiComp from "../components/Global/notification_component";
import { CreateAccountPopup } from "../components/Accounts/CreateAccountPopUp";
import { Loader } from "../components/Global/loader";
import { useAuthContext } from "../hooks/useAuthContext";
import { useLoader } from "../hooks/useLoader";

const base = process.env.REACT_APP_SERVER || "http://localhost:8000";

const bigInput = {
  width: "100%",
  padding: "14px 12px",
  fontSize: "18px",
  borderRadius: "10px",
  border: "1px solid #e3e3e3",
  marginBottom: "16px",
  boxSizing: "border-box",
};

const baseStyles = {
  column: {
    width: "100%",
    maxWidth: "420px",
    margin: "0 auto",
    padding: "28px 20px",
    fontFamily:
      "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial",
  },
  card: {
    background: "#fff",
    borderRadius: 14,
    padding: 20,
    boxShadow: "0 6px 18px rgba(16,24,40,0.06)",
    marginTop: 10,
  },
  headline: { fontSize: 22, fontWeight: 700, marginBottom: 12, textAlign: "left" },
  sub: { fontSize: 14, color: "#444", marginBottom: 18, textAlign: "left", lineHeight: 1.4 },
  input: { ...bigInput },
  primaryBtn: {
    background: "#2c8894",
    color: "white",
    padding: "12px 18px",
    borderRadius: "10px",
    border: "none",
    fontSize: "16px",
    minWidth: "160px",
  },
  tertiaryBtn: { background: "transparent", color: "#2c8894", border: "none", padding: "10px", fontSize: "15px" },
  bottomBar: {
    position: "fixed",
    left: 0,
    right: 0,
    bottom: 0,
    background: "#fff",
    padding: "16px 20px",
    boxShadow: "0 -6px 20px rgba(0,0,0,0.06)",
    display: "flex",
    justifyContent: "center",
  },
};

const countries = [
  { label: "Kenya", dial: "+254", flag: "🇰🇪" },
  { label: "South Sudan", dial: "+211", flag: "🇸🇸" },
];

export default function Login({ notOn, setnotOn }) {
  const navigate = useNavigate();
  const { dispatch } = useAuthContext();
  const { setLoader } = useLoader();

  const [phoneNo, setPhone] = useState("");
  const [pin, setPin] = useState("");
  const [country, setCountry] = useState(countries[0]);
  const [loading, setLoadingLocal] = useState(false);

  // CreateAccount popup state (keeps your previous behaviour)
  const [isclick, setIsclick] = useState(0);
  const [popUpStyle, setpopUpStyle] = useState({ display: "none", opacity: "100%" });

  const openCreateAccount = () => {
    setIsclick(1);
    setpopUpStyle({ display: "block", opacity: "10%" });
  };
  const closeCreateAccount = () => {
    setIsclick(0);
    setpopUpStyle({ display: "none", opacity: "100%" });
  };

  const isPhoneValid = (p) => /^\d{7,12}$/.test(p);
  const isPinValid = (p) => /^\d{4}$/.test(p);

  // call validate endpoint with { phoneNo, pin }
  const handleLogin = async (e) => {
    e && e.preventDefault();
    if (!isPhoneValid(phoneNo)) return alert("Enter a valid phone number.");
    if (!isPinValid(pin)) return alert("Your PIN must be 4 digits.");

    setLoadingLocal(true);
    setLoader(true);

    try {
      const fullPhone = country.dial + phoneNo;

      // POST to backend
      const res = await fetch(`${base}/api/user/validateuser`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phoneNo: fullPhone, pin }),
      });

      const json = await res.json().catch(() => ({}));

      // Token may come as header 'x-auth-token' or in body (legacy)
      const tokenFromHeader = res.headers.get("x-auth-token");
      const token = tokenFromHeader || json["x-auth-token"] || json.token || null;

      if (!res.ok) {
        const msg = json.message || "Invalid credentials";
        throw new Error(msg);
      }
      if (!token) {
        // Still allow login if backend returns ok and includes token in body under different key
        console.warn("No auth token returned by server");
      }

      // persist & dispatch
      if (token) localStorage.setItem("authToken", token);
      localStorage.setItem("phoneNo", fullPhone);

      dispatch({
        type: "LOGIN",
        payload: { phoneNo: fullPhone, authToken: token },
      });

      navigate("/Dashboard");
    } catch (err) {
      console.error("Login error:", err);
      alert(err.message || "Login failed");
    } finally {
      setLoadingLocal(false);
      setLoader(false);
    }
  };

  return (
    <>
      <NavBar setnotOn={setnotOn} />
      <Loader />
      <div className="main-box mt-7" style={{ display: popUpStyle.display }}>
        <CreateAccountPopup getBackStyle={closeCreateAccount} />
      </div>

      <div style={{ opacity: popUpStyle.opacity }}>
        <NotiComp notOn={notOn} />
        <div onClick={() => setnotOn({ display: "none" })}>
          <div style={{ minHeight: "100vh", background: "#f6f8fa", paddingBottom: 120 }}>
            <div style={baseStyles.column}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <div style={{ fontSize: 14, color: "#666" }}>Sign in</div>
                <div style={{ fontSize: 13, color: "#2c8894", cursor: "pointer" }} onClick={() => navigate("/OpenAccount")}>
                  Create account
                </div>
              </div>

              <form onSubmit={handleLogin} style={baseStyles.card}>
                <div style={baseStyles.headline}>Welcome back 👋</div>
                <div style={baseStyles.sub}>Log in using the Mobile Money phone number linked to your account.</div>

                <div style={{ display: "flex", gap: 8 }}>
                  <select
                    style={{ ...bigInput, maxWidth: 120, fontSize: 16, cursor: "pointer" }}
                    value={country.dial}
                    onChange={(e) => setCountry(countries.find((c) => c.dial === e.target.value) || countries[0])}
                  >
                    {countries.map((c) => (
                      <option key={c.dial} value={c.dial}>
                        {c.flag} {c.dial}
                      </option>
                    ))}
                  </select>

                  <input
                    style={{ ...bigInput, flex: 1 }}
                    value={phoneNo}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                    placeholder="712345678"
                    inputMode="tel"
                    maxLength={12}
                  />
                </div>

                <input
                  style={{ ...baseStyles.input, textAlign: "center", fontSize: 22, letterSpacing: 6 }}
                  placeholder="PIN"
                  value={pin}
                  inputMode="numeric"
                  maxLength={4}
                  onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 4))}
                  type="password"
                />

                <div style={{ textAlign: "right", fontSize: 13, cursor: "pointer", marginBottom: 12 }} onClick={() => navigate("/forgot-pin")}>
                  Forgot PIN?
                </div>

                <div style={{ width: "100%", padding: "16px 20px", maxWidth: 420, display: "flex", justifyContent: "space-between", gap: 12 }}>
                  <button type="button" style={{ ...baseStyles.tertiaryBtn, minWidth: 90 }} onClick={() => navigate("/")}>
                    Cancel
                  </button>

                  <button type="submit" style={baseStyles.primaryBtn} disabled={!isPhoneValid(phoneNo) || !isPinValid(pin) || loading}>
                    {loading ? "Logging in…" : "Login"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
}
