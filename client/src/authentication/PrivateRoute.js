import React from 'react'
import { useAuth } from '../contexts/AuthProvider'
import { Navigate, Outlet, useLocation } from 'react-router-dom';

function PrivateRoute() {
    const user = useAuth();
    const location = useLocation();
    
    if (!user.token && !user.loading) return <Navigate to="/login" state={{from: location}} replace/>;
    return <Outlet />;
}

export default PrivateRoute