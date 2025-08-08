import React, { createContext, useEffect, useState } from 'react'
export const AuthContext = createContext();
import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut, updateProfile } from "firebase/auth";
import app from '../Firebase/Firebase.init';


const auth = getAuth(app);
export default function AuthProvider( { children } ) {

  const [user, setUser] = useState([]) 
  const [loading, setLoading] = useState(true);

  const createUser = (email, password) => {
    setLoading(true)
    return createUserWithEmailAndPassword(auth, email, password);
  }

  const updateUser = (updatedData) => {
    return updateProfile(auth.currentUser, updatedData)
  }

  const logIn = (email, passowrd) => {
    setLoading(true)
    return signInWithEmailAndPassword(auth, email, passowrd);
  }

  const logOut = () => {
    return signOut(auth);
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        setUser(currentUser);
        setLoading(false);
    });
    return () => {
        unsubscribe();
    };
  }, [])
  

  const authData = {
    user,
    setUser,
    createUser,
    logIn,
    logOut,
    loading,
    setLoading,
    updateUser,
  }

  return (
    <AuthContext value={authData}>{children}</AuthContext>
  )
}
