import { useContext, useDebugValue } from "react";
import { AuthContext } from "../Context";

const useAuth = () => {
  const { auth } = useContext(AuthContext);
  useDebugValue(auth, (auth) =>
    auth?.user ? "User Looged In" : "User Logged out",
  );
  return useContext(AuthContext);
};

export { useAuth };
