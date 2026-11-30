import { ADDCART } from "../types/eccomerceTypes";

const addToCart = product => {
  return dispatch => {
    dispatch({
      type: ADDCART,
      payload: product,
    });
  };
};

export {addToCart}