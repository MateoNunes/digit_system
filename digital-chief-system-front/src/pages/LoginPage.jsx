import React, { useState } from 'react';
import { Cpu, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { useOutletContext } from 'react-router-dom';
import { api } from '../services/api';

const LoginPage = () => {
  const context = useOutletContext();
  const onLogin = context?.onLogin;
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const user = await api.login(username, password);

      // 登录成功
      if (typeof onLogin === 'function') {
        onLogin(user);
      } else {
        console.error('onLogin is not a function');
        setError('登录失败，请刷新页面重试');
      }
    } catch (err) {
      setError(err.message || '登录失败');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center relative overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-20">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div className="absolute top-0 -right-4 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      {/* 登录卡片 */}
      <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-96 z-10 border border-white/20 hover:border-white/40 transition-all">
        {/* 头部 */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl mx-auto flex items-center justify-center mb-4 shadow-lg">
            <Cpu className="text-white w-10 h-10" />
          </div>
          <h1 className="text-3xl font-bold text-white">数字总师系统</h1>
          <p className="text-blue-200 mt-2 text-sm">鞍钢设计院 · 智能化全过程管控</p>
        </div>

        {/* 登录表单 */}
        <form onSubmit={handleLogin} className="space-y-4">
          {/* 错误提示 */}
          {error && (
            <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-3 flex items-center gap-2">
              <AlertCircle className="text-red-400" size={18} />
              <span className="text-red-200 text-sm">{error}</span>
            </div>
          )}

          {/* 用户名 */}
          <div>
            <label className="block text-sm font-medium text-blue-200 mb-2">用户名</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="请输入用户名"
              className="w-full bg-slate-800/50 border border-slate-600 text-white rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder-slate-400"
              disabled={isLoading}
            />
            <p className="text-xs text-slate-400 mt-1">示例: zhangong, lizong, wangong, zhaogong</p>
          </div>

          {/* 密码 */}
          <div>
            <label className="block text-sm font-medium text-blue-200 mb-2">密码</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="请输入密码"
                className="w-full bg-slate-800/50 border border-slate-600 text-white rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder-slate-400 pr-10"
                disabled={isLoading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-slate-400 hover:text-slate-200 transition-colors"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            <p className="text-xs text-slate-400 mt-1">所有用户密码: 123456</p>
          </div>

          {/* 登录按钮 */}
          <button
            type="submit"
            disabled={isLoading || !username || !password}
            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-slate-600 disabled:to-slate-700 text-white font-bold py-3 rounded-lg transition-all shadow-lg hover:shadow-blue-500/30 disabled:shadow-none disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>登录中...</span>
              </div>
            ) : (
              '登录'
            )}
          </button>
        </form>

        {/* 底部提示 */}
        <div className="mt-6 pt-6 border-t border-white/10">
          <p className="text-xs text-slate-300 text-center">
            💡 <span className="text-blue-300">提示:</span> 使用任意用户名和密码 123456 登录
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
