import React from 'react'
import { Button } from 'react-bootstrap'
import NotiComp from '../Global/notification_component'
import ReviewSlider from './reviewSlider'

const AccountBody = (props) => {
  let acctype = props.accountType.toUpperCase();
  const words = props.accountType.split(" ");
  const { notOn, setnotOn } = props;

  return (
    <div>
      <NotiComp notOn={notOn} />

      <div onClick={() => setnotOn({ display: "none" })}>

        {/* Header Section */}
        <div style={{
          width: "100%",
          textAlign: "center",
          marginTop: "40px",
          marginBottom: "40px"
        }}>
          <h2 style={{
            fontSize: "32px",
            fontWeight: "bold",
            color: "#111"
          }}>
            LET'S GET STARTED WITH YOUR {acctype}
          </h2>
        </div>

        {/* First Row */}
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          maxWidth: "1200px",
          margin: "auto",
          padding: "20px"
        }}>
          <div style={{ flex: "1", minWidth: "300px", textAlign: "center" }}>
            <img
              src={props.firstpic}
              alt="Accountpic"
              style={{
                width: "100%",
                maxWidth: "500px",
                borderRadius: "12px"
              }}
            />
          </div>

          <div style={{
            flex: "1",
            minWidth: "300px",
            padding: "20px",
            fontSize: "18px",
            lineHeight: "1.6"
          }}>
            <div style={{ marginBottom: "20px" }}>
              Open a Digital {props.accountType} With Your Pan Card & Aadhaar Card
            </div>

            <Button
              href='/OpenAccount'
              variant='light'
              style={{
                color: "red",
                fontWeight: "bolder",
                fontSize: "22px",
                marginBottom: "15px"
              }}
            >
              OPEN NOW
            </Button>

            <div style={{ marginTop: "10px" }}>
              <a
                href="/"
                style={{
                  color: "#555",
                  fontSize: "14px",
                  textDecoration: "underline"
                }}
              >
                Terms and Conditions<span style={{ color: "red" }}>*</span>
              </a>
            </div>
          </div>
        </div>

        {/* Second Row */}
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          maxWidth: "1200px",
          margin: "auto",
          padding: "20px"
        }}>
          <div style={{ flex: "1", minWidth: "300px", textAlign: "center" }}>
            <img
              src={props.secondpic}
              alt="Accountpic"
              style={{
                width: "100%",
                maxWidth: "500px",
                borderRadius: "12px"
              }}
            />
          </div>

          <div style={{
            flex: "1",
            minWidth: "300px",
            padding: "20px",
            fontSize: "18px",
            lineHeight: "1.6"
          }}>
            <div>
              In the Internet age, almost everything is digital, including your bank account.
              RBH Bank’s Digital {props.accountType} is the best thing to happen to customers,
              and it has made banking easier than ever.
              <br /><br />
              All you need to open a Digital {props.accountType} is your Aadhaar number and PAN number.
              Don’t hesitate any more: apply now.
              <br /><br />
              Here’s what you get with RBH Bank’s Digital {words[0]} Bank Account:
              <ul style={{ marginTop: "10px" }}>
                <li>No charges on non-maintenance of balances*</li>
                <li>Instant and paperless</li>
                <li>Higher interest rates</li>
                <li>Anytime banking</li>
              </ul>
            </div>
            <Button
              href={"/OpenAccount"}
              variant='info'
              style={{
                color: "black",
                fontWeight: "bolder",
                fontSize: "22px",
                marginTop: "10px"
              }}
            >
              OPEN NOW
            </Button>
          </div>
        </div>

        {/* Reviews Header */}
        <div style={{
          width: "90%",
          margin: "40px auto 10px auto"
        }}>
          <h3 style={{
            fontSize: "26px",
            fontWeight: "bold",
            color: "#111"
          }}>
            Reviews And Rating
          </h3>
        </div>

        {/* Third Row */}
        <div style={{
          maxWidth: "1200px",
          margin: "auto",
          padding: "20px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center"
        }}>
          <div style={{ flex: "1", minWidth: "300px", textAlign: "center" }}>
            <ReviewSlider />
          </div>

          <div style={{
            flex: "1",
            minWidth: "300px",
            padding: "20px"
          }}>
            <h3 style={{ marginBottom: "10px" }}>Documentation</h3>
            <p style={{ lineHeight: "1.6" }}>
              To apply for Digital {props.accountType}, you will need to provide:

              <ol style={{ marginTop: "10px" }}>
                <li>PAN card</li>
                <li>Aadhaar card</li>
              </ol>
            </p>
          </div>
        </div>

      </div>
    </div>
  )
}

export default AccountBody;
