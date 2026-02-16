import { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(() => {
        const storedToken = localStorage.getItem('token');
        console.log('AuthContext: Initializing token from localStorage:', storedToken ? 'found' : 'not found');
        return storedToken;
    });
    const [loading] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        console.log('AuthContext: Token state changed to:', token ? 'present' : 'null');
    }, [token]);

    const user = token ? { token } : null;

    const login = (newToken) => {
        console.log('AuthContext: Attempting to log in with new token');
        localStorage.setItem('token', newToken);
        setToken(newToken);
        console.log('AuthContext: Token set and stored in localStorage.');
    };

    const logout = () => {
        console.log('AuthContext: Logging out.');
        localStorage.removeItem('token');
        setToken(null);
        console.log('AuthContext: Token removed from state and localStorage.');
        navigate('/login');
        console.log('AuthContext: Navigated to /login.');
    };

    return (
        <AuthContext.Provider value={{ user, token, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
