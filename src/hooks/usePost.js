import { useContext } from "react";
import { PostContext } from "../Context/index.js";

export const usePost = () => {
  return useContext(PostContext);
};
