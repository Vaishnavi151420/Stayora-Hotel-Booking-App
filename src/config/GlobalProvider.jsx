import { createContext, useContext, useState } from "react";

const globalize = createContext();

export default function GlobalProvider({ children }) {
  const [user, setUser] = useState("");

  return (
    <>
      <globalize.Provider value={{ user, setUser }}>
        {children}
      </globalize.Provider>
    </>
  );
}

export function globalContext() {
  return useContext(globalize);
}
