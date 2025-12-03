# 添加新工具完整教程（包含管理端配置）
## 📚 目录

1. [快速开始](#快速开始)
2. [用户端工具](#用户端工具)
3. [管理端配置](#管理端配置)
4. [完整示例](#完整示例)
5. [常见问题](#常见问题)

---

## 快速开始

### 6 个步骤添加完整工具

```
1️⃣ 在 mockData.jsx 中定义工具
   ↓
2️⃣ 创建用户端工具页面
   ↓
3️⃣ 在 src/pages/tools/index.js 中导出
   ↓
4️⃣ 在 src/routes/index.jsx 中添加路由
   ↓
5️⃣ 创建管理端配置页面
   ↓
6️⃣ 在 src/components/admin/configs/index.js 中导出
```

---

## 用户端工具

### 步骤 1️⃣: 在 mockData.jsx 中定义工具

**文件位置**: `src/constants/mockData.jsx`

```jsx
import { MyIcon } from 'lucide-react';

export const AGENT_TOOLS = [
  // ... 现有工具
  
  {
    id: 'my_tool',                    // 工具唯一标识
    title: '我的工具',                 // 工具名称
    description: '工具描述',           // 工具描述
    category: '工具分类',              // 工具分类
    icon: <MyIcon className="w-6 h-6 text-color-500" />,  // 图标
    color: 'bg-color-50',             // 背景颜色
    welcome: '欢迎消息',               // 欢迎消息
    adminConfigType: 'custom'         // 管理端配置类型（可选）
  }
];
```

### 步骤 2️⃣: 创建用户端工具页面

**文件位置**: `src/pages/tools/MyToolPage.jsx`

```jsx
import React, { useState } from 'react';
import ToolPageTemplate from './ToolPageTemplate';
import { AGENT_TOOLS } from '../../constants/mockData.jsx';

/**
 * 我的工具 - 工具页面
 * 路由: /tool/my_tool
 */
const MyToolPage = () => {
  const tool = AGENT_TOOLS.find(t => t.id === 'my_tool');
  
  // 你的状态和逻辑
  const [state, setState] = useState(null);

  return (
    <ToolPageTemplate tool={tool}>
      <div className="h-full flex flex-col bg-slate-50/50">
        {/* 你的自定义内容 */}
      </div>
    </ToolPageTemplate>
  );
};

export default MyToolPage;
```

### 步骤 3️⃣: 在 index.js 中导出

**文件位置**: `src/pages/tools/index.js`

```jsx
import MyToolPage from './MyToolPage';

export { MyToolPage };

export const TOOL_PAGES = {
  my_tool: MyToolPage,
};
```

### 步骤 4️⃣: 在路由中添加

**文件位置**: `src/routes/index.jsx`

```jsx
import { MyToolPage } from '../pages/tools';

{
  path: 'tool/my_tool',
  element: <MyToolPage />
}
```

---

## 管理端配置

### 步骤 5️⃣: 创建管理端配置页面

**文件位置**: `src/components/admin/configs/MyToolConfig.jsx`

```jsx
import React from 'react';
import ToolConfigTemplate from '../ToolConfigTemplate';
import { AGENT_TOOLS } from '../../../constants/mockData.jsx';

/**
 * 我的工具 - 管理端配置
 * 路由: /admin/tool/my_tool
 */
const MyToolConfig = () => {
  const tool = AGENT_TOOLS.find(t => t.id === 'my_tool');

  return (
    <ToolConfigTemplate tool={tool}>
      {/* 你的自定义配置内容 */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-4">我的工具配置</h3>
        
        {/* 配置表单 */}
        <div className="space-y-4">
          {/* 你的配置项 */}
        </div>
      </div>
    </ToolConfigTemplate>
  );
};

export default MyToolConfig;
```

### 步骤 6️⃣: 在 configs/index.js 中导出

**文件位置**: `src/components/admin/configs/index.js`

```jsx
import MyToolConfig from './MyToolConfig';

export { MyToolConfig };

export const TOOL_CONFIG_MAP = {
  my_tool: MyToolConfig,
};
```

---

## 完整示例

### 创建一个"数据分析"工具

#### 1. 在 mockData.jsx 中添加

```jsx
import { BarChart3 } from 'lucide-react';

export const AGENT_TOOLS = [
  {
    id: 'data_analysis',
    title: '数据分析',
    description: '分析数据并生成报告',
    category: '数据分析',
    icon: <BarChart3 className="w-6 h-6 text-purple-500" />,
    color: 'bg-purple-50',
    welcome: '欢迎使用数据分析工具。请上传 CSV 或 Excel 文件进行分析。',
    adminConfigType: 'custom'
  }
];
```

#### 2. 创建用户端页面 - DataAnalysisPage.jsx

```jsx
import React, { useState } from 'react';
import ToolPageTemplate from './ToolPageTemplate';
import { AGENT_TOOLS } from '../../constants/mockData.jsx';
import { Upload, BarChart3, Download } from 'lucide-react';

const DataAnalysisPage = () => {
  const tool = AGENT_TOOLS.find(t => t.id === 'data_analysis');
  const [file, setFile] = useState(null);
  const [analysis, setAnalysis] = useState(null);

  const handleFileUpload = (e) => {
    const uploadedFile = e.target.files?.[0];
    if (uploadedFile) {
      setFile({
        name: uploadedFile.name,
        size: (uploadedFile.size / 1024 / 1024).toFixed(2)
      });
    }
  };

  const handleAnalyze = () => {
    if (!file) return;
    
    // 模拟分析
    setTimeout(() => {
      setAnalysis({
        fileName: file.name,
        rows: 1000,
        columns: 15,
        stats: {
          mean: 45.6,
          median: 42.3,
          stdDev: 12.4
        }
      });
    }, 2000);
  };

  return (
    <ToolPageTemplate tool={tool}>
      <div className="h-full flex flex-col bg-slate-50/50">
        {/* 上传区域 */}
        <div className="p-8 bg-white border-b">
          <div className="max-w-2xl mx-auto">
            <label className="block border-2 border-dashed border-slate-300 rounded-lg p-8 text-center cursor-pointer hover:border-purple-400 hover:bg-purple-50/30 transition-all">
              <Upload className="w-12 h-12 text-slate-400 mx-auto mb-3" />
              <p className="font-medium mb-1">拖拽文件到此处</p>
              <p className="text-sm text-slate-500">或点击选择文件</p>
              <input
                type="file"
                accept=".csv,.xlsx,.xls"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>

            {file && (
              <div className="mt-6 p-4 bg-slate-50 rounded-lg">
                <p className="text-sm font-medium mb-4">已选择文件: {file.name} ({file.size} MB)</p>
                <button
                  onClick={handleAnalyze}
                  className="w-full px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 flex items-center justify-center gap-2"
                >
                  <BarChart3 size={18} />
                  开始分析
                </button>
              </div>
            )}
          </div>
        </div>

        {/* 结果区域 */}
        <div className="flex-1 overflow-y-auto p-8">
          {analysis && (
            <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg border">
              <h3 className="font-bold text-lg mb-4">分析结果</h3>
              <div className="space-y-2">
                <p>行数: {analysis.rows}</p>
                <p>列数: {analysis.columns}</p>
                <p>平均值: {analysis.stats.mean}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </ToolPageTemplate>
  );
};

export default DataAnalysisPage;
```

#### 3. 创建管理端配置 - DataAnalysisConfig.jsx

```jsx
import React, { useState } from 'react';
import ToolConfigTemplate from '../ToolConfigTemplate';
import { AGENT_TOOLS } from '../../../constants/mockData.jsx';
import { Settings } from 'lucide-react';

const DataAnalysisConfig = () => {
  const tool = AGENT_TOOLS.find(t => t.id === 'data_analysis');
  const [config, setConfig] = useState({
    maxFileSize: 100,
    supportedFormats: ['csv', 'xlsx', 'xls'],
    analysisDepth: 'standard'
  });

  return (
    <ToolConfigTemplate tool={tool}>
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          <Settings size={20} className="text-blue-600" />
          数据分析配置
        </h3>

        <div className="space-y-6">
          {/* 最大文件大小 */}
          <div>
            <label className="text-xs text-slate-600 block mb-2 font-medium">
              最大文件大小 (MB)
            </label>
            <input
              type="number"
              value={config.maxFileSize}
              onChange={(e) => setConfig({...config, maxFileSize: e.target.value})}
              className="w-full border border-slate-300 rounded p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* 分析深度 */}
          <div>
            <label className="text-xs text-slate-600 block mb-2 font-medium">
              分析深度
            </label>
            <select
              value={config.analysisDepth}
              onChange={(e) => setConfig({...config, analysisDepth: e.target.value})}
              className="w-full border border-slate-300 rounded p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="basic">基础分析</option>
              <option value="standard">标准分析</option>
              <option value="advanced">高级分析</option>
            </select>
          </div>

          {/* 保存按钮 */}
          <div className="flex gap-2 pt-4 border-t border-slate-200">
            <button className="px-6 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors font-medium">
              保存配置
            </button>
            <button className="px-6 py-2 bg-slate-200 text-slate-700 rounded-lg text-sm hover:bg-slate-300 transition-colors font-medium">
              取消
            </button>
          </div>
        </div>
      </div>
    </ToolConfigTemplate>
  );
};

export default DataAnalysisConfig;
```

#### 4. 在 src/pages/tools/index.js 中导出

```jsx
import DataAnalysisPage from './DataAnalysisPage';

export { DataAnalysisPage };

export const TOOL_PAGES = {
  data_analysis: DataAnalysisPage,
};
```

#### 5. 在 src/components/admin/configs/index.js 中导出

```jsx
import DataAnalysisConfig from './DataAnalysisConfig';

export { DataAnalysisConfig };

export const TOOL_CONFIG_MAP = {
  data_analysis: DataAnalysisConfig,
};
```

#### 6. 在 src/routes/index.jsx 中添加路由

```jsx
import { DataAnalysisPage } from '../pages/tools';

{
  path: 'tool/data_analysis',
  element: <DataAnalysisPage />
}
```

---

## 常见问题

### Q: 管理端配置是必需的吗？

A: 不是必需的。如果工具不需要管理端配置，可以跳过步骤 5-6。

### Q: 如何为工具添加多个配置页面？

A: 在一个配置文件中创建多个 `<div>` 块，每个块代表一个配置部分。

### Q: 如何在配置中保存数据？

A: 使用 `useState` 管理配置状态，然后通过 API 调用保存到后端。

### Q: 如何在用户端工具中访问管理端配置？

A: 配置是独立的，用户端工具无法直接访问。配置的效果应该通过 API 返回给用户端。

### Q: 如何删除工具？

A: 删除以下文件和代码：
1. 从 mockData.jsx 中删除工具定义
2. 删除 src/pages/tools/MyToolPage.jsx
3. 从 src/pages/tools/index.js 中删除导出
4. 从 src/routes/index.jsx 中删除路由
5. 删除 src/components/admin/configs/MyToolConfig.jsx
6. 从 src/components/admin/configs/index.js 中删除导出

---

## 检查清单

添加新工具时，请确保完成以下步骤：

- [ ] 在 mockData.jsx 中添加工具定义
- [ ] 创建用户端工具页面 (MyToolPage.jsx)
- [ ] 在 src/pages/tools/index.js 中导出
- [ ] 在 src/pages/tools/index.js 中添加到 TOOL_PAGES
- [ ] 在 src/routes/index.jsx 中导入工具页面
- [ ] 在 src/routes/index.jsx 中添加路由
- [ ] 创建管理端配置页面 (MyToolConfig.jsx)
- [ ] 在 src/components/admin/configs/index.js 中导出
- [ ] 在 src/components/admin/configs/index.js 中添加到 TOOL_CONFIG_MAP
- [ ] 刷新浏览器测试
- [ ] 验证工具卡片显示正确
- [ ] 验证点击卡片能进入工具页面
- [ ] 验证管理端能进入配置页面

---

## 文件结构

```
src/
├── pages/
│   └── tools/
│       ├── ToolPageTemplate.jsx
│       ├── MyToolPage.jsx              # 新增
│       └── index.js
├── components/
│   └── admin/
│       ├── configs/
│       │   ├── ToolConfigTemplate.jsx
│       │   ├── MyToolConfig.jsx        # 新增
│       │   └── index.js
│       └── ToolConfigTemplate.jsx
├── routes/
│   └── index.jsx                       # 修改
└── constants/
    └── mockData.jsx                    # 修改
```

---

## 总结

✅ **6 个步骤添加完整工具**

✅ **用户端和管理端完全独立**

✅ **每个工具都可以自定义**

✅ **易于扩展和维护**

现在你可以轻松添加新工具了！
