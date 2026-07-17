import { useReducer } from "react";
import { ProfileContext } from "../Context/index";
import { initialState, profileReducer } from "../reducers/profileReducers.js";

const ProfileProvider = ({ children }) => {
  const [state, dispatch] = useReducer(profileReducer, initialState);
  return (
    <ProfileContext.Provider value={{ state, dispatch }}>
      {children}
    </ProfileContext.Provider>
  );
};

export default ProfileProvider;
