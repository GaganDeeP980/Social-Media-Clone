import axios from "axios";
import { GET_PROFILE_FAILURE, GET_PROFILE_SUCCESS, LOGIN_FAILURE, LOGIN_REQUEST, LOGIN_SUCCESS, SEARCH_USER_FAILURE, SEARCH_USER_REQUEST, SEARCH_USER_SUCCESS, UPDATE_PROFILE_FAILURE, UPDATE_PROFILE_SUCCESS } from "./auth.actionType.jsx";
import { API_BASE_URL } from "../../config/api.jsx";

export const loginUserAction = (loginData) => async (dispatch) => {
    dispatch({ type: LOGIN_REQUEST });
    try {
        const { data } = await axios.post(`${API_BASE_URL}/auth/signin`, loginData.data);
        if (data.token) {
            localStorage.setItem("jwt", data.token);
        }

        console.log("Login Successful", data);
        dispatch({ type: LOGIN_SUCCESS, payload: data.token });
    } catch (error) {
        console.log(error);
        dispatch({ type: LOGIN_FAILURE, payload: error });
    }
}

export const registerUserAction = (registerData) => async (dispatch) => {
    dispatch({ type: LOGIN_REQUEST });
    try {
        const {data} = await axios.post(`${API_BASE_URL}/auth/signup`, registerData.data);
        if (data.token) {
            localStorage.setItem("jwt", data.token);
        }
        
        console.log("Registration Successful",data);
        dispatch({ type: LOGIN_SUCCESS, payload: data.token });
    } catch (error) {
        console.log(error);
        dispatch({ type: LOGIN_FAILURE, payload: error });
    }
}

export const getProfileAction = (jwt) => async (dispatch) => {
    dispatch({ type: LOGIN_REQUEST });
    try {
        const {data} = await axios.get(`${API_BASE_URL}/api/users/profile`,{
            headers: {
                'Authorization': `Bearer ${jwt}`
            },
        });
        console.log("Profile Retrieved Successfully",data);
        dispatch({ type: GET_PROFILE_SUCCESS, payload: data });
    } catch (error) {
        console.log(error);
        dispatch({ type: GET_PROFILE_FAILURE, payload: error });
    }
}

export const updateProfileAction = ( profileData,jwt) => async (dispatch) => {
    dispatch({ type: LOGIN_REQUEST });
    try {
        const {data} = await axios.put(`${API_BASE_URL}/api/users`, profileData, {
            headers: {
                'Authorization': `Bearer ${jwt}`
            }
        });
        console.log("Profile Updated Successfully",data);
        dispatch({ type: UPDATE_PROFILE_SUCCESS, payload: data });
    } catch (error) {
        console.log(error);
        dispatch({ type: UPDATE_PROFILE_FAILURE, payload: error });
    }
}

export const searchUser = (query) => async (dispatch) => {
    dispatch({ type: SEARCH_USER_REQUEST });

    try {
        const token = localStorage.getItem("jwt");

        const { data } = await axios.get(
            `${API_BASE_URL}/api/users/search?query=${query}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        console.log("SearchUser:", data);

        dispatch({ type: SEARCH_USER_SUCCESS, payload: data });
    } catch (error) {
        console.log(error);
        dispatch({ type: SEARCH_USER_FAILURE, payload: error });
    }
};
