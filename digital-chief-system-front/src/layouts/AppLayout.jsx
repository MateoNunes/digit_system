import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { api } from '../services/api';
const AppLayout = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  // 初始化时从 localStorage 恢复用户信息
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const user = await api.getMe();
          setCurrentUser(user);
        } catch (error) {
          console.error('Failed to restore session:', error);
          localStorage.removeItem('token');
          localStorage.removeItem('currentUser');
        }
      }
      setIsLoading(false);
    };

    checkAuth();
  }, []);

  const handleLogin = (user) => {
    setCurrentUser(user);
    // Token is already set in api.login
    navigate('/user');
  };

  const handleSwitchToAdmin = () => {
    navigate('/admin');
  };

  const handleSwitchToUser = () => {
    navigate('/user');
  };

  const handleLogout = () => {
    api.logout();
    setCurrentUser(null);
    navigate('/login');
  };

  // 加载中，显示空白或加载指示器
  if (isLoading) {
    return <div></div>;
  }

  // 如果已登录且在登录页，重定向到用户主页
  if (currentUser && location.pathname === '/login') {
    return <Navigate to="/user" replace />;
  }

  // 如果没有登录
  if (!currentUser) {
    // 如果不在登录页，重定向到登录页
    if (location.pathname !== '/login') {
      return <Navigate to="/login" replace />;
    }
    // 在登录页，显示登录页面
    return <Outlet context={{ onLogin: handleLogin }} />;
  }

  // 已登录且不在登录页，显示正常内容
  return (
    <Outlet
      context={{
        user: currentUser,
        onSwitchToAdmin: handleSwitchToAdmin,
        onSwitchToUser: handleSwitchToUser,
        onLogout: handleLogout
      }}
    />
  );
};

export default AppLayout;
