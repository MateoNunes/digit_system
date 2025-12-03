import React, { useState, useRef, useEffect } from 'react';
import { Cpu, Settings, LogOut, User, Clock } from 'lucide-react';

const UserHeader = ({ user, onSwitchToAdmin, onLogout }) => {
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef(null);

  // 点击外部关闭菜单
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="bg-white border-b border-slate-200 shrink-0 z-20 h-16 flex items-center justify-between px-6 shadow-sm">
      {/* 左侧 - Logo 和标题 */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shadow-md">
          <Cpu className="text-white w-5 h-5" />
        </div>
        <span className="font-bold text-xl tracking-tight text-slate-800">数字总师系统</span>
        <span className="px-2 py-0.5 bg-blue-50 text-blue-700 text-xs rounded-full font-medium border border-blue-100">
          User End
        </span>
      </div>

      {/* 右侧 - 用户信息和菜单 */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3 pl-6 border-l border-slate-100">
          <div className="text-right hidden sm:block">
            <div className="text-sm font-bold text-slate-700">{user.name}</div>
            <div className="text-xs text-slate-500">{user.profession}</div>
          </div>

          {/* 头像 - 点击打开菜单 */}
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center font-bold shadow-md border-2 border-white hover:shadow-lg hover:scale-105 transition-all cursor-pointer"
            >
              {user.avatar}
            </button>

            {/* 下拉菜单 */}
            {showMenu && (
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                {/* 用户信息卡片 */}
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 border-b border-slate-200">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center font-bold text-sm">
                      {user.avatar}
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">{user.name}</p>
                      <p className="text-xs text-slate-600">{user.profession}</p>
                    </div>
                  </div>
                </div>

                {/* 菜单项 */}
                <div className="py-2">
                  {/* 用户信息 */}
                  <button className="w-full px-4 py-2.5 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-3 transition-colors">
                    <User size={16} className="text-slate-500" />
                    <div>
                      <p className="font-medium">用户信息</p>
                      <p className="text-xs text-slate-500">{user.department}</p>
                    </div>
                  </button>

                  {/* 最后登录 */}
                  <button className="w-full px-4 py-2.5 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-3 transition-colors">
                    <Clock size={16} className="text-slate-500" />
                    <div>
                      <p className="font-medium">最后登录</p>
                      <p className="text-xs text-slate-500">{user.lastLogin}</p>
                    </div>
                  </button>

                  {/* 分割线 */}
                  <div className="my-2 border-t border-slate-200"></div>

                  {/* 管理端 - 仅管理员显示 */}
                  {user.role === 'admin' && (
                    <>
                      <button
                        onClick={() => {
                          onSwitchToAdmin();
                          setShowMenu(false);
                        }}
                        className="w-full px-4 py-2.5 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-3 transition-colors"
                      >
                        <Settings size={16} className="text-slate-500" />
                        <span>切换到管理端</span>
                      </button>
                      <div className="my-2 border-t border-slate-200"></div>
                    </>
                  )}

                  {/* 退出登录 */}
                  <button
                    onClick={() => {
                      onLogout();
                      setShowMenu(false);
                    }}
                    className="w-full px-4 py-2.5 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-3 transition-colors"
                  >
                    <LogOut size={16} />
                    <span>退出登录</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default UserHeader;
