import { combineReducers } from "redux";
import counterReducer from "./counterReducer";
import todoReducer from "./todoReducers";
import eccomerceReducer from "./eccomerceReducer";
import authReducer from "./authReducer";
import notesReducer from "./notesReducer";

const rootReducer=combineReducers({
app:counterReducer,
todos:todoReducer ,
eccomerce:eccomerceReducer ,
auth:authReducer,
notes:notesReducer 
});
export default rootReducer