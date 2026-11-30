import { ADDTODO, REMOVETODO, UPDATETODO } from '../types/todoTypes';

const initialState = {
  todoList: [],
};

const todoReducer = (state = initialState, action) => {
  console.log(action);
  switch (action.type) {
    case ADDTODO:
      return {
        ...state,
        todoList: [...state.todoList, action.payload],
      };
    case REMOVETODO:
      return {
        ...state,
        todoList: state.todoList.filter(todo => todo.id !== action.payload),
      };
    case UPDATETODO:
      return {
        ...state,
        todoList: state.todoList.map(todo =>
          todo.id === action.payload.id
            ? { ...todo, todo: action.payload.todo }
            : todo,
        ),
      };
    default:
      return { ...state };
  }
};

export default todoReducer;
