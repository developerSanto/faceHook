import { useContext } from "react";
import { ProfileContext } from "../Context/index.js";

export const useProfile = () => {
  return useContext(ProfileContext);
};
