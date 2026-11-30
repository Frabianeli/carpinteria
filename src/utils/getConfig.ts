import Cookies from "js-cookie";

export const getConfig = () => ({
    headers: {
      Authorization: `JWT ${Cookies.get('accessToken')}`,
      "Content-Type": "application/json"
    }
  })