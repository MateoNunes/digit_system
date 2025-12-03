import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useOutletContext, useNavigate } from 'react-router-dom';
import UserHeader from '../components/UserHeader';
import WelcomeBanner from '../components/WelcomeBanner';
import ToolsGrid from '../components/ToolsGrid';
import { AGENT_TOOLS, GENERAL_AGENT } from '../constants/mockData.jsx';

const UserDashboard = () => {
  const context = useOutletContext() || {};
  const { user, onSwitchToAdmin, onLogout } = context;
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('全部');
  const [allowedTools, setAllowedTools] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTools = async () => {
      try {
        const tools = await api.getTools();
        // Filter AGENT_TOOLS based on the keys returned from backend
        const allowedKeys = tools.map(t => t.key);
        const filteredTools = AGENT_TOOLS.filter(t => allowedKeys.includes(t.id));
        setAllowedTools(filteredTools);
      } catch (error) {
        console.error('Failed to fetch tools:', error);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchTools();
    }
  }, [user]);

  if (!user || loading) {
    return <div>Loading...</div>;
  }

  const handleStartChat = () => {
    // 可以导航到通用助手页面，或者在这里处理
    navigate('/tool/general_assistant');
  };

  return (
    <div className="h-screen flex flex-col bg-slate-50 text-slate-800 font-sans overflow-hidden">
      <UserHeader user={user} onSwitchToAdmin={onSwitchToAdmin} onLogout={onLogout} />

      <main className="flex-1 overflow-hidden flex flex-col p-4 relative">
        <div className="flex flex-col flex-1 overflow-hidden">
          <div className="flex-shrink-0">
            <WelcomeBanner
              user={user}
              onStartChat={handleStartChat}
            />
          </div>
          <ToolsGrid
            tools={allowedTools}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
        </div>
      </main>
    </div>
  );
};

export default UserDashboard;
