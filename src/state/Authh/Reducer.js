import {
  REGISTER_REQUEST,
  REGISTER_SUCCESS,
  REGISTER_FAILURE,
  LOGIN_REQUEST,
  LOGIN_SUCCESS,
  LOGIN_FAILURE,
  GET_USER_REQUEST,
  GET_USER__SUCCESS,
  GET_USER__FAILURE,
  LOGOUT,
} from "./ActionType";

const initialState = {
  user: null,
  jwt: null,
  loading: false,
  error: null,
};

const authReducer = (state = initialState, action) => {
  switch (action.type) {
    // REQUESTS
    case REGISTER_REQUEST:
    case LOGIN_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };

    case GET_USER_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
        user: state.user, // 🔥 KEEP USER
        jwt: state.jwt,
      };

    // REGISTER
    case REGISTER_SUCCESS:
      return {
        ...state,
        loading: false,
        user: action.payload,
      };

    case REGISTER_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    // LOGIN
    case LOGIN_SUCCESS:
      return {
        ...state,
        loading: false,
        jwt: action.payload,
      };

    case LOGIN_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    // GET USER
    case GET_USER__SUCCESS:
      return {
        ...state,
        loading: false,
        user: action.payload,
      };

    case GET_USER__FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
        user: state.user,
        jwt: state.jwt,
      };

    case LOGOUT:
      return {
        ...initialState,
      };

    default:
      return state;
  }
};

export default authReducer;
