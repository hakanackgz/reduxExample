import {
  FULLFILED_LOGIN,
  PENDING_LOGIN,
  REJECT_LOGIN,
} from '../types/authTypes';

const initialState = {
  isLogin: false,
  pending: false,
};

const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case PENDING_LOGIN:
      return {
        ...state,
        pending: true,
      };
    case FULLFILED_LOGIN:
      return {
        ...state,
        isLogin: true,
        pending: false,
      };
    case REJECT_LOGIN:
      return {
        ...state,
        isLogin: false,
        pending: false,
      };
    default:
      return {
        ...state,
      };
  }
};
export default authReducer