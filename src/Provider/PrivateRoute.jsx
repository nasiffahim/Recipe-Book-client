import React, { use } from 'react'
import { AuthContext } from './AuthProvider';
import { Navigate, useLocation } from 'react-router';

export default function PrivateRoute({children}) {

    const { user, loading } = use(AuthContext)
    const location = useLocation();

    if(loading) {
        return <div className="flex justify-center items-center h-screen">
            <span className="loading loading-bars loading-xl"></span>
        </div>
    }

    if(user && user?.email){
        return children;
    }
    return <Navigate state={location.pathname} to="/auth/log-in"></Navigate>


  
}
