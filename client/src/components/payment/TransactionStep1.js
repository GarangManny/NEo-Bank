import React from 'react'
import StepNavigator from '../CreateAccount/FirstComponent';

const TransactionStep1 = ({
    setnotOn,
    setPaymentStep,
    paymentStep,
    userAccNumber,
    setData,
    payeeAccountNo,
    setRemark,
    setAmount,
    amount,
    remark
}) => {

    const updateRemark = (e) => {
        setRemark(e.target.value)
    }

    function prevStepPayemnt(e) {
        setPaymentStep(paymentStep - 1);
    }

    const handleAmountChange = event => {
        var result = event.target.value.replace(/\D/g, '');
        setAmount(Number(result));
    }

    const SetPaymentRequest = (e) => {
        e.preventDefault();
        setData({
            from: {
                accountNo: userAccNumber,
                amount: amount.toString()
            },
            to: {
                accountNo: payeeAccountNo,
                amount: amount.toString()
            },
            remark: remark
        })
        setPaymentStep(paymentStep + 1)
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
                        backgroundColor: "#fafafa",
                        borderRadius: "8px",
                        padding: "20px"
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

                    <form onSubmit={SetPaymentRequest}>

                        {/* Amount */}
                        <div style={{ marginBottom: "15px" }}>
                            <label style={{ fontSize: "14px", fontWeight: "bold" }}>
                                Amount*
                            </label>
                            <input
                                style={{
                                    width: "100%",
                                    padding: "8px",
                                    borderRadius: "5px",
                                    border: "1px solid #ccc",
                                    marginTop: "5px"
                                }}
                                type="text"
                                name="Amount"
                                placeholder="Enter Amount"
                                value={amount}
                                onChange={handleAmountChange}
                                required
                            />
                        </div>

                        {/* Remark */}
                        <div style={{ marginBottom: "20px" }}>
                            <label style={{ fontSize: "14px", fontWeight: "bold" }}>
                                Remark (optional)
                            </label>
                            <input
                                style={{
                                    width: "100%",
                                    padding: "8px",
                                    borderRadius: "5px",
                                    border: "1px solid #ccc",
                                    marginTop: "5px"
                                }}
                                type="text"
                                name="Remark"
                                placeholder="Remarks"
                                value={remark}
                                onChange={updateRemark}
                            />
                        </div>

                        <StepNavigator
                            step={paymentStep}
                            totalsteps={3}
                            prevStep={prevStepPayemnt}
                            backExits={true}
                        />
                    </form>
                </div>
            </div>
        </div>
    )
}

export default TransactionStep1
