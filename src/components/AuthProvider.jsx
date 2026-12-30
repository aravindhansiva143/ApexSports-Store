import React, { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

export default function AuthProvider(props) {
  const [user, setUser] = useState(null)

  const login = (user) => {
    setUser(user)
  }

  const logout = () => {
    setUser(null)
  }

  return (
    <div>
      <AuthContext.Provider value={{ user, login, logout }}>
        {props.children}
      </AuthContext.Provider>
    </div>
  )
}

export const useAuth = () => {
  return useContext(AuthContext)
}
