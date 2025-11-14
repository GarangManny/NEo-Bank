// src/components/CreateAccount/FirstComponent.js
import React, { useEffect, useRef, useState } from "react";
//import axios from "axios";
import { useNavigate } from "react-router-dom";

const base = process.env.REACT_APP_SERVER || "http://localhost:8000";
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
  headline: {
    fontSize: 22,
    fontWeight: 700,
    marginBottom: 12,
    textAlign: "left",
  },
  sub: {
    fontSize: 14,
    color: "#444",
    marginBottom: 18,
    textAlign: "left",
    lineHeight: 1.4,
  },
  input: {
    width: "100%",
    padding: "14px 12px",
    fontSize: "18px",
    borderRadius: "10px",
    border: "1px solid #e3e3e3",
    marginBottom: "16px",
    boxSizing: "border-box",
  },
  primaryBtn: {
    background: "#2c8894",
    color: "white",
    padding: "12px 18px",
    borderRadius: "10px",
    border: "none",
    fontSize: "16px",
    minWidth: "160px",
  },
  tertiaryBtn: {
    background: "transparent",
    color: "#2c8894",
    border: "none",
    padding: "10px",
    fontSize: "15px",
  },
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
const centerColumn = { width: "100%", maxWidth: "420px", margin: "0 auto", padding: "28px 20px", fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial" };
const headlineStyle = { fontSize: "22px", fontWeight: 700, marginBottom: "12px", textAlign: "left" };
const subStyle = { fontSize: "14px", color: "#444", marginBottom: "18px", textAlign: "left", lineHeight: 1.4 };
const bigInput = { width: "100%", padding: "14px 12px", fontSize: "18px", borderRadius: "10px", border: "1px solid #e3e3e3", marginBottom: "16px", boxSizing: "border-box" };
const bottomBar = { position: "fixed", left: 0, right: 0, bottom: 0, background: "#fff", padding: "16px 20px", boxShadow: "0 -6px 20px rgba(0,0,0,0.06)", display: "flex", justifyContent: "center" };
const primaryBtn = { background: "#2c8894", color: "white", padding: "12px 18px", borderRadius: "10px", border: "none", fontSize: "16px", minWidth: "160px" };
const tertiaryBtn = { background: "transparent", color: "#2c8894", border: "none", padding: "10px", fontSize: "15px" };
const countries = [
  { label: "Kenya", dial: "+254", flag: "🇰🇪" },
  { label: "South Sudan", dial: "+211", flag: "🇸🇸" },
];


function PinInput({ length = 4, value = "", onChange }) {
  return (
    <input inputMode="numeric" maxLength={length} value={value} onChange={(e) => onChange(e.target.value.replace(/\D/g, "").slice(0, length))} style={{ ...bigInput, textAlign: "center", letterSpacing: "8px", fontSize: "24px" }} placeholder={"•".repeat(length)} />
  );
}

export default function SignupFlow({ onSuccess }) {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [name, setName] = useState("");
  const [pin, setPin] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const phoneRef = useRef(null);
  const [country, setCountry] = useState(countries[0]);


  useEffect(() => { if (phoneRef.current) phoneRef.current.focus(); }, [step]);

  const isPhoneValid = (p) => /^\d{7,12}$/.test(p.replace(/\D/g, ""));
  const isOtpValid = (o) => /^\d{4}$/.test(o);
  const isNameValid = (n) => n.trim().length >= 2;
  const isPinValid = (p) => /^\d{4}$/.test(p);
  const isEmailValid = (e) => e.length === 0 || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

  const callApi = async (path, body) => {
  const res = await fetch(base + path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  const json = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, json };
};


  const handleSendOtp = async () => {
    if (!isPhoneValid(phone)) return alert("Enter a valid phone number.");
    setLoading(true);
    try {
      const { ok, json } = await callApi("/api/user/send-otp", { phoneNo:country.dial + phone });
      if (!ok) return alert(json.message || "Failed to send OTP");
      // server logs OTP to console (dev). proceed to verification screen.
      setStep(2);
      alert("OTP sent (dev: check server console/log).");
    } catch (err) {
      alert("Unable to send OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (!isOtpValid(otp)) return alert("Enter 4-digit OTP.");
    setLoading(true);
    try {
      const { ok, json } = await callApi("/api/user/verify-otp", { phoneNo: phone, otp });
      if (!ok) return alert(json.message || "Invalid OTP");
      setStep(3);
    } catch (err) {
      alert("OTP verification error");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveName = () => { if (!isNameValid(name)) return alert("Enter your name"); setStep(4); };
  const handleSetPin = () => { if (!isPinValid(pin)) return alert("PIN must be 4 digits"); setStep(5); };

  const handleFinish = async () => {
    if (!isEmailValid(email)) return alert("Enter valid email or leave blank");
    setLoading(true);
    try {
      const { ok, json } = await callApi("/api/user/register", { phoneNo: country.dial + phone, name, pin, email: email || null });
      if (!ok) return alert(json.message || "Registration failed");
      // success
      alert("Account created");
      if (onSuccess) onSuccess({ username: name });
      setStep(6);
    } catch (err) {
      alert("Signup failed");
    } finally {
      setLoading(false);
    }
  };

  const goBack = () => step > 1 && setStep(step - 1);

  return (
    <div style={{ minHeight: "15vh", background: "#f6f8fa", paddingBottom: "120px" }}>
      <div style={centerColumn}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <div style={{ fontSize: 14, color: "#666" }}>{step <= 5 ? `Step ${step} of 5` : "Complete"}</div>
          <div style={{ fontSize: 13, color: "#2c8894", cursor: "pointer" }} onClick={() => navigate('/login')}>Have an account?</div>
        </div>

        <div style={{ background: "#fff", borderRadius: 14, padding: 18, boxShadow: "0 6px 18px rgba(16,24,40,0.06)" }}>
          {step === 1 && (
            <>
              <div style={headlineStyle}>Enter your phone</div>
              <div style={subStyle}>We’ll send an OTP to verify your Mobile Money number. Country code +211 / +254 as you choose.</div>
              <div style={{ display: "flex", gap: 8 }}>
                
                <select
  style={{
    ...baseStyles.input,
    maxWidth: 120,
    fontSize: 16,
    cursor: "pointer"
  }}
  value={country.dial}
  onChange={(e) =>
    setCountry(
      countries.find((c) => c.dial === e.target.value) || countries[0]
    )
  }
>
  {countries.map((c) => (
    <option key={c.dial} value={c.dial}>
      {c.flag} {c.dial}
    </option>
  ))}
</select>

        <div style={{ display: "flex" }}><input ref={phoneRef} style={{ ...bigInput, flex: 1 }} value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))} placeholder="e.g. 912345678" inputMode="tel" /></div>
              
              </div>
               <div style={{flex:"1 1 100%", width: "100%", padding: "16px 20px", maxWidth: 420, display: "flex", justifyContent: "space-between", gap: 12 }}>
          <button onClick={goBack} style={{ ...tertiaryBtn, minWidth: 90 }} disabled={step === 1}>Back</button>

          {step === 1 && <button style={primaryBtn} onClick={handleSendOtp} disabled={!isPhoneValid(phone) || loading}>{loading ? "Sending…" : "Send OTP"}</button>}
           </div>
            </>
          )}

          {step === 2 && (
            <>
              <div style={headlineStyle}>Enter the 4-digit code</div>
              <div style={subStyle}>OTP sent to {phone}. (Dev: server console contains the OTP.)</div>
              <input style={{ ...bigInput, textAlign: "center", fontSize: 22, letterSpacing: 8 }} value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 4))} placeholder="— — — —" inputMode="numeric" />
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
                <button onClick={() => setStep(1)} style={tertiaryBtn}>Edit phone</button>
                <button onClick={async () => {
                  setLoading(true);
                  await callApi("/api/user/send-otp", { phoneNo: phone });
                  setLoading(false);
                  alert("OTP resent (dev). Check server log.");
                }} style={tertiaryBtn}>Resend</button>
              </div>
              <div style={{flex:"1 1 100%", width: "100%", padding: "16px 20px", maxWidth: 420, display: "flex", justifyContent: "space-between", gap: 12 }}>
          <button onClick={goBack} style={{ ...tertiaryBtn, minWidth: 90 }} disabled={step === 1}>Back</button>

         {step === 2 && <button style={primaryBtn} onClick={handleVerifyOtp} disabled={!isOtpValid(otp) || loading}>{loading ? "Checking…" : "Verify"}</button>}
          </div>
            </>
          )}

          {step === 3 && (
            <>
              <div style={headlineStyle}>What should we call you?</div>
              <div style={subStyle}>Use your real full name so other users can find you.</div>
              <input style={bigInput} value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" />
            
            <div style={{flex:"1 1 100%", width: "100%", padding: "16px 20px", maxWidth: 420, display: "flex", justifyContent: "space-between", gap: 12 }}>
          <button onClick={goBack} style={{ ...tertiaryBtn, minWidth: 90 }} disabled={step === 1}>Back</button>
          {step === 3 && <button style={primaryBtn} onClick={handleSaveName} disabled={!isNameValid(name)}>Continue</button>}
          </div>
            
            </>
          )}

          {step === 4 && (
            <>
              <div style={headlineStyle}>Create a 4-digit PIN</div>
              <div style={subStyle}>You’ll use this PIN to confirm payments — keep it safe.</div>
              <PinInput length={4} value={pin} onChange={setPin} />

            <div style={{flex:"1 1 100%", width: "100%", padding: "16px 20px", maxWidth: 420, display: "flex", justifyContent: "space-between", gap: 12 }}>
          <button onClick={goBack} style={{ ...tertiaryBtn, minWidth: 90 }} disabled={step === 1}>Back</button>

          {step === 4 && <button style={primaryBtn} onClick={handleSetPin} disabled={!isPinValid(pin)}>Set PIN</button>}
        </div>

            </>
          )}

          {step === 5 && (
            <>
              <div style={headlineStyle}>Optional — your email</div>
              <div style={subStyle}>We’ll only use this for receipts & recovery. You can skip and add later.</div>
              <input style={bigInput} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com (optional)" />
              <div style={{ fontSize: 13, color: "#666", marginTop: 8 }}>By continuing you agree to our Terms.</div>
            <div style={{flex:"1 1 100%", width: "100%", padding: "16px 20px", maxWidth: 420, display: "flex", justifyContent: "space-between", gap: 12 }}>
          <button onClick={goBack} style={{ ...tertiaryBtn, minWidth: 90 }} disabled={step === 1}>Back</button>
          {step === 5 && <button style={primaryBtn} onClick={handleFinish} disabled={!isEmailValid(email) || loading}>{loading ? "Creating…" : "Finish"}</button>}
        </div>
            </>
          )}

          {step === 6 && (
            <>
              <div style={headlineStyle}>All set 🎉</div>
              <div style={subStyle}>Your account was created. Finish KYC later in the Dashboard to unlock higher limits.</div>
            <div style={{flex:"1 1 100%", width: "100%", padding: "16px 20px", maxWidth: 420, display: "flex", justifyContent: "space-between", gap: 12 }}>
          <button onClick={goBack} style={{ ...tertiaryBtn, minWidth: 90 }} disabled={step === 1}>Back</button>
          {step === 6 && <button style={primaryBtn} onClick={() => { if (onSuccess) onSuccess(); navigate("/Dashboard"); }}>Go to dashboard</button>}
        </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
