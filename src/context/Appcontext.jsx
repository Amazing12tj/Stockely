import { createContext, useEffect, useState } from "react";
import axios from "axios";
import { deleteData, getData } from "../utils/indexedDB";
const AppContext = createContext();

const AppProvider = ({ children }) => {
  const [checkAuth, setCheckAuth] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const env = process.env.NODE_ENV;

  const backendUrl =
    env === "production"
      ? "https://stockely.com:3002"
      : "http://localhost:3002";

  useEffect(() => {
    const getUserAuth = async () => {
      const inUserDt = await getData("user_auth");
      if (inUserDt) {
        if (!inUserDt.email || !inUserDt.uid) {
          setCurrentUser(null);
          await deleteData("user_auth");
        }
        const response = await axios.post(`${backendUrl}/user/data`, {
          uid: inUserDt.uid,
        });
        setCurrentUser(response.data);
      } else {
        setCurrentUser(null);
      }
    };
    getUserAuth();
  }, [backendUrl, checkAuth]);

  return (
    <AppContext.Provider
      value={{
        loading,
        checkAuth,
        setCheckAuth,
        setLoading,
        backendUrl,
        currentUser,
        setCurrentUser,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export { AppContext, AppProvider };
