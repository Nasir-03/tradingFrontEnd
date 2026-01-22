import axios from "axios";
import {
  GET_USER__FAILURE,
  GET_USER__SUCCESS,
  GET_USER_REQUEST,
  LOGIN_FAILURE,
  LOGIN_REQUEST,
  LOGIN_SUCCESS,
  LOGOUT,
  REGISTER_FAILURE,
  REGISTER_REQUEST,
  REGISTER_SUCCESS,
} from "./ActionType";
import { baseUrl } from "@/Backend/BackendUrl";
import { set } from "zod";
import { toast } from "sonner";

// const baseUrl = "http://localhost:8083";

export const register = (userData, navigate) => async (dispatch) => {
  dispatch({ type: REGISTER_REQUEST });

  try {
    const response = await axios.post(`${baseUrl}/auth/register`, userData);

    dispatch({
      type: REGISTER_SUCCESS,
      payload: response.data, // user object
    });
    toast.success("Registration Successful! Please Sign In.");
    navigate("/signin");
  } catch (err) {
    console.log("BACKEND ERROR:", err.response?.data);
    dispatch({
      type: REGISTER_FAILURE,
      payload: err.response?.data?.message || err.message,
    });
    toast.error(err.response?.data?.message || err.message);
  }
};

// export const login = (userData) => async (dispatch) => {
//   dispatch({ type: LOGIN_REQUEST });

//   try {
//     const response = await axios.post(`${baseUrl}/auth/login`, userData.data);

//     const token = response.data.token;   // 👈 backend returns JWT here

//     console.log("JWT FROM BACKEND =", token);

//     // save in redux
//     dispatch({ type: LOGIN_SUCCESS, payload: token });

//     // also save in localStorage (so user stays logged in)
//     localStorage.setItem("jwt", token);
//     userData.navigate("/")

//   } catch (err) {
//     dispatch({
//       type: LOGIN_FAILURE,
//       payload: err.response?.data?.message || err.message,
//     });
//   }
// };

export const login = (data,setLoading) => async (dispatch) => {
  dispatch({ type: LOGIN_REQUEST });
  setLoading(true);

  try {
    const res = await axios.post(`${baseUrl}/auth/login`, data);

    const token = res.data.token;

    localStorage.setItem("jwt", token);

    dispatch({ type: LOGIN_SUCCESS, payload: token });

    toast.success("Login Successful");
    dispatch(getUser(token)); // load user profile
  } catch (err) {
    dispatch({
      type: LOGIN_FAILURE,
      payload: err.response?.data?.message || err.message,
    });
    toast.error(err.response?.data?.message || err.message);
  } finally {
    setLoading(false);
  }
};

export const getUser = (jwt) => async (dispatch) => {
  dispatch({ type: GET_USER_REQUEST });

  try {
    const response = await axios.get(`${baseUrl}/auth/getUser`, {
      headers: {
        Authorization: `Bearer ${jwt}`,
      },
    });
    const user = response.data;
    console.log(user);
    dispatch({ type: GET_USER__SUCCESS, payload: user });
  } catch (err) {
    dispatch({ type: GET_USER__FAILURE, payload: err.message });
    console.log(err);
  }
};

export const logout = () => (dispatch) => {
  localStorage.clear();
  dispatch({ type: LOGOUT });
};
