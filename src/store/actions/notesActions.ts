import { ADDNOTE, DELETENOTE, UPDATENOTE } from "../types/notesTypes";

const addNewNote = (note:any) => {
  return dispatch => {
    dispatch({
      type: ADDNOTE,
      payload: note,
    });
  };
};
const updateNote = note => {
  return dispatch => {
    dispatch({
      type: UPDATENOTE,
      payload: note,
    });
  };
};
const deleteNote = noteId => {
  return dispatch => {
    dispatch({
      type: DELETENOTE,
      payload: noteId,
    });
  };
};
export {addNewNote,deleteNote,updateNote}