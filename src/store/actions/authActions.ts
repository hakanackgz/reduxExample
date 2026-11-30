import {
  FULLFILED_LOGIN,
  PENDING_LOGIN,
  REJECT_LOGIN,
} from '../types/authTypes';

const loginUser = () => {
  return dispatch => {
    dispatch({
      type: PENDING_LOGIN,
    });
    try {
      dispatch({
        type: FULLFILED_LOGIN,
      });
    } catch (error) {
      console.log('❌ Error:', error);
      dispatch({
        type: REJECT_LOGIN,
      });
    }
  };
};

export {loginUser}
