import axios from "axios";
export const ValidateUser = async (fullPhoneNo, pin) => {
    return await axios({
        method: 'POST',
        url: `${process.env.REACT_APP_SERVER||"http://localhost:8000"}/api/user/validateuser`,
        data: {
            phoneNo:fullPhoneNo,
            pin: pin
        }
    })
}
