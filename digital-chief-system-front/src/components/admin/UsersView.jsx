import React, { useState, useEffect } from 'react';
import { Users, Filter, Search, MoreHorizontal, CheckCircle2, AlertCircle, X, Plus, Trash2, Edit } from 'lucide-react';
import { api } from '../../services/api';
import ImportUsersModal from './ImportUsersModal';
import LoadingSpinner from '../common/LoadingSpinner';

const UsersView = () => {
  const [users, setUsers] = useState([]);
  const [professions, setProfessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [showImportModal, setShowImportModal] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    name: '',
    role: 'user',
    profession_id: '',
    department: '',
    status: 'active'
  });

  // Filter & Sort State
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [professionFilter, setProfessionFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('DESC');

  // Debounce search and filter
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchData();
    }, 500);
    return () => clearTimeout(timer);
  }, [search, roleFilter, professionFilter, statusFilter, sortBy, sortOrder]);

  const fetchData = async () => {
    try {
      const [usersData, professionsData] = await Promise.all([
        api.getUsers({
          search,
          role: roleFilter,
          profession_id: professionFilter,
          status: statusFilter,
          sortBy,
          order: sortOrder
        }),
        api.getProfessions()
      ]);
      setUsers(usersData);
      setProfessions(professionsData);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'ASC' ? 'DESC' : 'ASC');
    } else {
      setSortBy(field);
      setSortOrder('DESC'); // Default to DESC for new field
    }
  };

  const handleAdd = () => {
    setEditingUser(null);
    setFormData({
      username: '',
      password: '',
      name: '',
      role: 'user',
      profession_id: professions[0]?.id || '',
      department: '',
      status: 'active'
    });
    setShowAddModal(true);
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setFormData({
      username: user.username,
      password: '', // Leave blank to keep unchanged
      name: user.name,
      role: user.role,
      profession_id: user.profession_id || '',
      department: user.department,
      status: user.status
    });
    setShowAddModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('确定要删除该用户吗？')) return;
    try {
      await api.deleteUser(id);
      fetchData();
    } catch (error) {
      alert('删除失败: ' + error.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingUser) {
        await api.updateUser(editingUser.id, formData);
      } else {
        await api.createUser(formData);
      }
      setShowAddModal(false);
      fetchData();
    } catch (error) {
      alert('操作失败: ' + error.message);
    }
  };

  const handleExport = async () => {
    try {
      await api.exportUsers();
    } catch (error) {
      alert('导出失败: ' + error.message);
    }
  };

  if (loading && !users.length) {
    return (
      <div className="flex justify-center items-center h-64">
        <LoadingSpinner size={40} />
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-slate-100 flex flex-col gap-4 bg-slate-50/50">
        <div className="flex justify-between items-center">
          <div className="flex gap-2">
            <button onClick={handleAdd} className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 flex items-center gap-2">
              <Users size={14} /> 新增用户
            </button>
            <div className="flex items-center gap-2">
              <button onClick={() => setShowImportModal(true)} className="px-4 py-2 bg-white border border-slate-300 text-slate-700 text-sm rounded-lg hover:bg-slate-50 flex items-center gap-2">
                <Plus size={14} className="rotate-45" /> 导入
              </button>
              <button onClick={handleExport} className="px-4 py-2 bg-white border border-slate-300 text-slate-700 text-sm rounded-lg hover:bg-slate-50 flex items-center gap-2">
                <Filter size={14} /> 导出
              </button>
            </div>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-slate-400 w-4 h-4" />
            <input
              type="text"
              placeholder="搜索用户..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 pr-4 py-2 border rounded-lg text-sm w-64 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-4 items-center text-sm">
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
          >
            <option value="">所有角色</option>
            <option value="admin">管理员</option>
            <option value="user">普通用户</option>
          </select>
          <select
            value={professionFilter}
            onChange={(e) => setProfessionFilter(e.target.value)}
            className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
          >
            <option value="">所有专业</option>
            {professions.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
          >
            <option value="">所有状态</option>
            <option value="active">正常</option>
            <option value="inactive">停用</option>
          </select>
          {(roleFilter || professionFilter || statusFilter || search) && (
            <button
              onClick={() => {
                setRoleFilter('');
                setProfessionFilter('');
                setStatusFilter('');
                setSearch('');
              }}
              className="text-blue-600 hover:text-blue-800 text-xs"
            >
              清除筛选
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <table className="w-full text-sm text-left">
        <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-medium">
          <tr>
            <th className="px-6 py-3 text-left cursor-pointer hover:bg-slate-100" onClick={() => handleSort('username')}>
              <div className="flex items-center gap-1">
                用户名 {sortBy === 'username' && (sortOrder === 'ASC' ? '↑' : '↓')}
              </div>
            </th>
            <th className="px-6 py-3 text-left cursor-pointer hover:bg-slate-100" onClick={() => handleSort('name')}>
              <div className="flex items-center gap-1">
                姓名 {sortBy === 'name' && (sortOrder === 'ASC' ? '↑' : '↓')}
              </div>
            </th>
            <th className="px-6 py-3 text-left cursor-pointer hover:bg-slate-100" onClick={() => handleSort('role')}>
              <div className="flex items-center gap-1">
                角色 {sortBy === 'role' && (sortOrder === 'ASC' ? '↑' : '↓')}
              </div>
            </th>
            <th className="px-6 py-3 text-left cursor-pointer hover:bg-slate-100" onClick={() => handleSort('Profession.name')}> {/* Changed to sort by nested property */}
              <div className="flex items-center gap-1">
                专业 {sortBy === 'Profession.name' && (sortOrder === 'ASC' ? '↑' : '↓')}
              </div>
            </th>
            <th className="px-6 py-3 text-left cursor-pointer hover:bg-slate-100" onClick={() => handleSort('department')}>
              <div className="flex items-center gap-1">
                部门 {sortBy === 'department' && (sortOrder === 'ASC' ? '↑' : '↓')}
              </div>
            </th>
            <th className="px-6 py-3 text-left cursor-pointer hover:bg-slate-100" onClick={() => handleSort('status')}>
              <div className="flex items-center gap-1">
                状态 {sortBy === 'status' && (sortOrder === 'ASC' ? '↑' : '↓')}
              </div>
            </th>
            <th className="px-6 py-3 text-left cursor-pointer hover:bg-slate-100" onClick={() => handleSort('last_login')}>
              <div className="flex items-center gap-1">
                最后登录 {sortBy === 'last_login' && (sortOrder === 'ASC' ? '↑' : '↓')}
              </div>
            </th>
            <th className="px-6 py-3 text-right">操作</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {users.map(u => (
            <tr key={u.id} className="hover:bg-slate-50/80">
              <td className="px-6 py-4 font-medium text-slate-900">{u.username}</td>
              <td className="px-6 py-4 text-slate-600">{u.name}</td>
              <td className="px-6 py-4">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${u.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-slate-100 text-slate-800'
                  }`}>
                  {u.role === 'admin' ? '管理员' : '普通用户'}
                </span>
              </td>
              <td className="px-6 py-4 text-slate-600">{u.Profession?.name || '-'}</td>
              <td className="px-6 py-4 text-slate-600">{u.department || '-'}</td>
              <td className="px-6 py-4">
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${u.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-slate-100 text-slate-500'
                  }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${u.status === 'active' ? 'bg-green-600' : 'bg-slate-400'}`}></span>
                  {u.status === 'active' ? '正常' : '停用'}
                </span>
              </td>
              <td className="px-6 py-4 text-slate-500 text-xs">
                {u.last_login ? new Date(u.last_login).toLocaleString() : '从未登录'}
              </td>
              <td className="px-6 py-4 text-right">
                <div className="flex items-center justify-end gap-2">
                  <button
                    onClick={() => handleEdit(u)}
                    className="p-1 text-slate-400 hover:text-blue-600 transition-colors"
                    title="编辑"
                  >
                    <Edit size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(u.id)}
                    className="p-1 text-slate-400 hover:text-red-600 transition-colors"
                    title="删除"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl w-96 p-6 shadow-2xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold">{editingUser ? '编辑用户' : '新增用户'}</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">用户名</label>
                <input
                  type="text"
                  value={formData.username}
                  onChange={e => setFormData({ ...formData, username: e.target.value })}
                  className="w-full border rounded-lg p-2 text-sm"
                  required
                  disabled={!!editingUser}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  {editingUser ? '密码 (留空不修改)' : '密码'}
                </label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={e => setFormData({ ...formData, password: e.target.value })}
                  className="w-full border rounded-lg p-2 text-sm"
                  required={!editingUser}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">姓名</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="w-full border rounded-lg p-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">角色</label>
                  <select
                    value={formData.role}
                    onChange={e => setFormData({ ...formData, role: e.target.value })}
                    className="w-full border rounded-lg p-2 text-sm"
                  >
                    <option value="user">普通用户</option>
                    <option value="admin">管理员</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">状态</label>
                  <select
                    value={formData.status}
                    onChange={e => setFormData({ ...formData, status: e.target.value })}
                    className="w-full border rounded-lg p-2 text-sm"
                  >
                    <option value="active">正常</option>
                    <option value="inactive">停用</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">专业</label>
                <select
                  value={formData.profession_id}
                  onChange={e => setFormData({ ...formData, profession_id: e.target.value })}
                  className="w-full border rounded-lg p-2 text-sm"
                >
                  <option value="">选择专业</option>
                  {professions.map(p => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">部门</label>
                <input
                  type="text"
                  value={formData.department}
                  onChange={e => setFormData({ ...formData, department: e.target.value })}
                  className="w-full border rounded-lg p-2 text-sm"
                />
              </div>
              <div className="pt-4 flex justify-end gap-2">
                <button type="button" onClick={() => setShowAddModal(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg text-sm">取消</button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">保存</button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Import Modal */}
      {showImportModal && (
        <ImportUsersModal
          onClose={() => setShowImportModal(false)}
          onSuccess={() => {
            fetchData();
            // Optional: keep modal open or close it
          }}
        />
      )}
    </div>
  );
};

export default UsersView;
