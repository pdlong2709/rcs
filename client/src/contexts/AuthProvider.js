import axios from 'axios';
import React, { createContext, useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { BASE_API_URL } from '../utils/environment';

const AuthContext = createContext();

function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState('');
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    useEffect(() => {
        const checkAuthorization = async () => {
            const accessToken = localStorage.getItem('token');
            console.log('access', accessToken)
            if (!accessToken) {
                setUser(null);
                setToken('');
                setLoading(false);
            } else {
                setToken(accessToken);
                try {
                    const response = await axios.get(`${BASE_API_URL}/users/authorizeUser`, {
                        headers: {
                            Authorization: `Bearer ${accessToken}`
                        }
                    })
                    if (response.data) {
                        const responseData = response.data;
                        setUser(responseData.data);
                    }
                } catch (error) {
                    setUser(null);
                } finally {
                    setLoading(false);
                }
            }
        }

        checkAuthorization();
    }, [])

    const login = (userData, token) => {
        setUser(userData);
        setToken(token);
        localStorage.setItem("token", token);
    }

    const logout = () => {
        setUser(null);
        setToken('');
        localStorage.removeItem('token');
        navigate('/homeCustomer')
    }

    return (
        <AuthContext.Provider value={{
            user, token, login, logout, loading,
            setUser, setToken
        }}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider;

export const useAuth = () => {
    return useContext(AuthContext);
}