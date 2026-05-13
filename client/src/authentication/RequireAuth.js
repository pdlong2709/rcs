import React from 'react'
import { useAuth } from '../contexts/AuthProvider'
import { Navigate, Outlet, useLocation } from 'react-router-dom';

const RequireAuth = ({ allowedRoles }) => {
    const userAuth = useAuth();
    const location = useLocation();
    console.log(location)
    if (!userAuth.loading) {
        return (
            allowedRoles.includes(userAuth.user?.role)
                ? <Outlet />
                : userAuth?.user
                ? <Navigate to={'/unauthorized'} state={{ from: location }} replace />
                : <Navigate to={'/login'} state={{ from: location }} replace />
        )
    }
}

export default RequireAuth