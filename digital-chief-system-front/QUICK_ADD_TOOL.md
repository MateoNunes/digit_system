cat# 快速添加工具 - 速查表
## 4 步快速添加工具

### 步骤 1: mockData.jsx

```jsx
import { MyIcon } from 'lucide-react';

export const AGENT_TOOLS = [
  {
    id: 'my_tool',
    title: '工具名称',
    description: '工具描述',
    category: '分类',
    icon: <MyIcon className="w-6 h-6 text-color-500" />,
    color: 'bg-color-50',
    welcome: '欢迎消息',
    adminConfigType: 'prompt_only'
  }
];
```

### 步骤 2: MyToolPage.jsx

```jsx
import React, { useState } from 'react';
import ToolPageTemplate from './ToolPageTemplate';
import { AGENT_TOOLS } from '../../constants/mockData.jsx';

const MyToolPage = () => {
  const tool = AGENT_TOOLS.find(t => t.id === 'my_tool');
  
  return (
    <ToolPageTemplate tool={tool}>
      <div className="h-full flex flex-col bg-slate-50/50">
        {/* 你的内容 */}
      </div>
    </ToolPageTemplate>
  );
};

export default MyToolPage;
```

### 步骤 3: index.js

```jsx
import MyToolPage from './MyToolPage';

export { MyToolPage };

export const TOOL_PAGES = {
  my_tool: MyToolPage,
};
```

### 步骤 4: routes/index.jsx

```jsx
import { MyToolPage } from '../pages/tools';

{
  path: 'tool/my_tool',
  element: <MyToolPage />
}
```

---

## 常用代码片段

### 对话框

```jsx
const [messages, setMessages] = useState([]);
const [input, setInput] = useState('');

const send = () => {
  setMessages([...messages, { type: 'user', content: input }]);
  setInput('');
};
```

### 表单

```jsx
const [form, setForm] = useState({ name: '', email: '' });

const handleChange = (e) => {
  setForm({ ...form, [e.target.name]: e.target.value });
};
```

### 文件上传

```jsx
const [files, setFiles] = useState([]);

const handleUpload = (e) => {
  setFiles([...files, ...e.target.files]);
};
```

### 搜索

```jsx
const [query, setQuery] = useState('');
const [results, setResults] = useState([]);

const search = () => {
  // 搜索逻辑
};
```

---

## 颜色和图标

### 颜色

```
bg-blue-50      bg-purple-50    bg-green-50
bg-orange-50    bg-red-50       bg-teal-50
bg-indigo-50    bg-slate-50
```

### 图标

```jsx
import { 
  Bot, Search, Upload, Download, FileText,
  BarChart3, Layers, Activity, FileSearch,
  Sparkles, Send, Trash2, CheckCircle
} from 'lucide-react';
```

---

## 布局模板

### 上下布局

```jsx
<div className="h-full flex flex-col">
  <div className="p-8 bg-white border-b">
    {/* 上部分 */}
  </div>
  <div className="flex-1 overflow-y-auto p-8">
    {/* 下部分 */}
  </div>
</div>
```

### 左右布局

```jsx
<div className="h-full flex">
  <div className="w-64 bg-white border-r p-8">
    {/* 左侧 */}
  </div>
  <div className="flex-1 overflow-y-auto p-8">
    {/* 右侧 */}
  </div>
</div>
```

---

## 常用样式

### 输入框

```jsx
<input
  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
/>
```

### 按钮

```jsx
<button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-slate-400">
  按钮
</button>
```

### 卡片

```jsx
<div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
  内容
</div>
```

### 列表

```jsx
<div className="space-y-2">
  {items.map(item => (
    <div key={item.id} className="p-4 bg-white rounded-lg border">
      {item.name}
    </div>
  ))}
</div>
```

---

## 调试技巧

### 检查工具是否显示

1. 确认 mockData.jsx 中有工具定义
2. 确认工具 ID 正确
3. 刷新浏览器

### 检查路由是否工作

1. 确认 routes/index.jsx 中有路由
2. 确认路由路径正确
3. 打开浏览器控制台查看错误

### 检查导入是否正确

1. 确认 index.js 中有导出
2. 确认 routes/index.jsx 中有导入
3. 确认文件名拼写正确

---

## 完整示例

### 最小化工具

```jsx
import React from 'react';
import ToolPageTemplate from './ToolPageTemplate';
import { AGENT_TOOLS } from '../../constants/mockData.jsx';

const MinimalToolPage = () => {
  const tool = AGENT_TOOLS.find(t => t.id === 'minimal_tool');
  
  return (
    <ToolPageTemplate tool={tool}>
      <div className="h-full flex flex-col bg-slate-50/50 p-8">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-4">欢迎</h2>
          <p className="text-slate-600">这是一个最小化的工具页面</p>
        </div>
      </div>
    </ToolPageTemplate>
  );
};

export default MinimalToolPage;
```

---

## 常见错误

| 错误 | 原因 | 解决方案 |
|------|------|---------|
| 工具卡片不显示 | mockData.jsx 中没有定义 | 添加工具定义 |
| 点击卡片无反应 | 路由未配置 | 在 routes/index.jsx 中添加路由 |
| 页面显示空白 | 组件导出错误 | 检查 index.js 导出 |
| 样式不正确 | Tailwind 类名错误 | 检查类名拼写 |

---

## 下一步

1. 查看 `ADD_NEW_TOOL_TUTORIAL.md` 了解详细步骤
2. 参考现有工具页面作为模板
3. 开始创建你的工具！

---

**快速链接**:
- 📄 `ADD_NEW_TOOL_TUTORIAL.md` - 完整教程
- 📄 `TOOL_CUSTOMIZATION_GUIDE.md` - 自定义指南
- 📄 `FLEXIBLE_TOOL_PAGES.md` - 架构说明
