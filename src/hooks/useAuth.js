import { useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';

const useAuth = () => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));

  useEffect(() => {
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setUser(decoded);
      } catch (error) {
        console.error('Invalid token');
        setToken(null);
        localStorage.removeItem('token');
      }
    }
  }, [token]);

  const login = (email, password) => {
    // In a real app, you'd make an API call here.
    // For this mock, we'll just create a fake token.
    const fakeToken =
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyLCJlbWFpbCI6ImFkbWluQGdtYWlsLmNvbSJ9.DRT0Nso9hXqA1ZQFAWrmSoGNY_2d3w_xbwU-Uxn2-Gg';
    setToken(fakeToken);
    localStorage.setItem('token', fakeToken);
  };

  const register = (email, password) => {
    // In a real app, you'd make an API call here.
    // For this mock, we'll just create a fake token.
    const fakeToken =
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyLCJlbWFpbCI6ImFkbWluQGdtYWlsLmNvbSJ9.DRT0Nso9hXqA1ZQFAWrmSoGNY_2d3w_xbwU-Uxn2-Gg';
    setToken(fakeToken);
    localStorage.setItem('token', fakeToken);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
  };

  return { user, token, login, register, logout };
};

export default useAuth;
