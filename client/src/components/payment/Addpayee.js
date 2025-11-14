import React, { useState } from 'react'
import axios from 'axios';
import { useAuthContext } from '../../hooks/useAuthContext';
import { useLoader } from '../../hooks/useLoader';
import StepNavigator from '../CreateAccount/FirstComponent';

const Addpayee = ({
    setnotOn,
    payeeAccountNo,
    setPayeeAccountNo,
    userAccNumber,
    paymentStep,
    setPaymentStep,
    totalsteps
}) => {

    const { authToken } = useAuthContext();
    const { setLoader } = useLoader();

    const [iFSCcode, setiFSCcode] = useState("");
    const [senderName, setsenderName] = useState("");
    const [errorStyle, seterrorStyle] = useState('none');
    const [accountmaxlim, setaccountmaxlim] = useState(0);

    function confirmAccountNumber(e) {
        if (e.target.value.length === payeeAccountNo.length && e.target.value !== payeeAccountNo) {
            seterrorStyle("block");
        } else {
            seterrorStyle('none');
        }
    }

    function updateIfsc(e) {
        const ifsc = e.target.value.toUpperCase();
        setiFSCcode(ifsc);
    }

    function updatename(e) {
        setsenderName(e.target.value.toUpperCase());
    }

    const handleAccountChange = event => {
        var result = event.target.value.replace(/\D/g, '');
        setPayeeAccountNo(result);
        setaccountmaxlim(result.length);
    }

    async function addpayee(e) {
        e.preventDefault();
        setLoader(true);

        try {
            const [firstname, lastname] = senderName.split(" ");
            const res = await axios({
                method: "post",
                url: `${process.env.REACT_APP_SERVER}api/account/addpayee`,
                headers: {
                    "Content-Type": "application/json",
                    'x-auth-token': authToken
                },
                data: {
                    accountNo: userAccNumber,
                    payee: {
                        firstname: firstname,
                        lastname: lastname,
                        accountNo: payeeAccountNo
                    }
                }
            });

            console.log(res.status);
            setPaymentStep(paymentStep + 1);
        }
        catch (err) {
            console.log(err);
        }
        finally {
            setLoader(false);
        }
    }

    return (
        <div
            style={{ width: "100%", height: "auto" }}
            onClick={() => setnotOn({ display: "none" })}
        >

            <div
                style={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "center",
                    marginTop: "30px"
                }}
            >
                <div
                    style={{
                        width: "40%",
                        border: "1px solid #ccc",
                        padding: "20px",
                        borderRadius: "8px",
                        backgroundColor: "#fafafa"
                    }}
                >
                    <div
                        style={{
                            fontSize: "13px",
                            marginBottom: "15px",
                            fontWeight: "bold"
                        }}
                    >
                        Fields marked *(star) are MANDATORY.
                    </div>

                    <form onSubmit={e => addpayee(e)}>

                        {/* ACCOUNT NUMBER */}
                        <div style={{ marginBottom: "15px" }}>
                            <label style={{ fontSize: "14px", fontWeight: "bold" }}>
                                Account Number*
                            </label>
                            <input
                                style={{
                                    width: "100%",
                                    padding: "8px",
                                    border: "1px solid #ccc",
                                    borderRadius: "5px",
                                    marginTop: "5px"
                                }}
                                type="password"
                                name="payeeAccountNo"
                                placeholder="Enter Account Number"
                                value={payeeAccountNo}
                                onChange={handleAccountChange}
                                minLength="10"
                                required
                            />
                        </div>

                        {/* CONFIRM ACCOUNT NUMBER */}
                        <div style={{ marginBottom: "15px" }}>
                            <label style={{ fontSize: "14px", fontWeight: "bold" }}>
                                Confirm Account Number*
                            </label>
                            <input
                                style={{
                                    width: "100%",
                                    padding: "8px",
                                    border: "1px solid #ccc",
                                    borderRadius: "5px",
                                    marginTop: "5px"
                                }}
                                type="text"
                                name="confirmaccnumber"
                                placeholder="Confirm Account Number"
                                maxLength={accountmaxlim}
                                minLength="10"
                                onChange={confirmAccountNumber}
                                required
                            />
                            <div
                                style={{
                                    display: errorStyle,
                                    color: "red",
                                    fontSize: "12px",
                                    marginTop: "5px"
                                }}
                            >
                                Account Numbers Don't Match
                            </div>
                        </div>

                        {/* FULL NAME */}
                        <div style={{ marginBottom: "15px" }}>
                            <label style={{ fontSize: "14px", fontWeight: "bold" }}>
                                Full Name*
                            </label>
                            <input
                                style={{
                                    width: "100%",
                                    padding: "8px",
                                    border: "1px solid #ccc",
                                    borderRadius: "5px",
                                    marginTop: "5px"
                                }}
                                type="text"
                                placeholder="Enter Sender's Name"
                                value={senderName}
                                onChange={updatename}
                                required
                            />
                        </div>

                        {/* IFSC */}
                        <div style={{ marginBottom: "20px" }}>
                            <label style={{ fontSize: "14px", fontWeight: "bold" }}>
                                IFSC*
                            </label>
                            <input
                                style={{
                                    width: "100%",
                                    padding: "8px",
                                    border: "1px solid #ccc",
                                    borderRadius: "5px",
                                    marginTop: "5px"
                                }}
                                type="text"
                                placeholder="Enter IFSC Code"
                                value={iFSCcode}
                                onChange={updateIfsc}
                                minLength="11"
                                maxLength="11"
                                required
                            />
                        </div>

                        <StepNavigator
                            step={paymentStep}
                            backExits={false}
                            prevStep={null}
                            totalsteps={totalsteps}
                        />
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Addpayee;
