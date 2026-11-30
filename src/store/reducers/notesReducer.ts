import { ADDNOTE, DELETENOTE, UPDATENOTE } from '../types/notesTypes';

const initialState = {
  notes: [],
};

const notesReducer = (state = initialState, action: any) => {
    console.log("reducer",action)

  switch (action.type) {
    case ADDNOTE:
      return {
        ...state,
        notes: [...state.notes, action.payload],
      };
    case DELETENOTE:
      return {
        ...state,
        notes: state.notes.filter(item => item.id !== action.payload),
      };
    case UPDATENOTE:
      return {
        ...state,
        notes: state.notes.map(item =>
          item.id ===action.payload.id
            ? {
                ...item,
                title: action.payload.title,
                description: action.payload.description,
              }
            : item,
        ),
      };
    default:
      return {
        ...state,
      };
  }
};

export default notesReducer;
