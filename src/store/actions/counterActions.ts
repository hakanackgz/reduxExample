import { DECREMENT, INCREMENT } from '../types/counterTypes';

const increment = () => {
  return dispatch => {
    dispatch({
      type: INCREMENT,
    });
  };
};
const decrement = () => {
  return dispatch => {
    dispatch({
      type: DECREMENT,
    });
  };
};

export {increment,decrement}