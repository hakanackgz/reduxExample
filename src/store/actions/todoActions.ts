import { ADDTODO, REMOVETODO, UPDATETODO } from '../types/todoTypes';

const addNewTodo = form => {
  return dispatch => {
    dispatch({
      type: ADDTODO,
      payload: form,
    });
  };
};
const removeTodo = todoID => {
  return dispatch => {
    dispatch({
      type: REMOVETODO,
      payload: todoID,
    });
  };
};
const updateTodo = form => {
  return dispatch => {
    dispatch({
      type: UPDATETODO,
      payload: form,
    });
  };
};
export { addNewTodo,removeTodo,updateTodo };
