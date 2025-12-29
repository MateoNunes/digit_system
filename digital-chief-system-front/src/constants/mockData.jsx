import { 
  Bot, 
  BarChart3, 
  Search, 
  Layers, 
  FileText, 
  Activity, 
  FileSearch,
  Sparkles,
  FileBox
} from 'lucide-react';
// 1. 用户角色定义
export const MOCK_USERS = [
  { id: 'u1', name: '张工', username: 'zhangong', password: '123456', role: 'user', profession: '结构工程', avatar: 'Z', department: '结构工程室', status: 'active', lastLogin: '2023-10-27 09:15' },
  { id: 'u2', name: '李总', username: 'lizong', password: '123456', role: 'admin', profession: '项目管理', avatar: 'L', department: '技术质量部', status: 'active', lastLogin: '2023-10-27 08:30' },
  { id: 'u3', name: '王工', username: 'wangong', password: '123456', role: 'user', profession: '给排水', avatar: 'W', department: '公辅设施室', status: 'inactive', lastLogin: '2023-10-25 14:20' },
  { id: 'u4', name: '赵工', username: 'zhaogong', password: '123456', role: 'user', profession: '电气', avatar: 'Z', department: '电气自动化室', status: 'active', lastLogin: '2023-10-26 11:05' },
];

// 2. 日志数据
export const MOCK_LOGS = [
  { id: 1, user: '张工', action: '执行图纸检索', resource: '冷却塔结构图.dwg', time: '10:23:45', status: 'success', ip: '192.168.1.102' },
  { id: 2, user: '李总', action: '更新知识库', resource: '2024设计规范.pdf', time: '09:15:12', status: 'success', ip: '192.168.1.55' },
  { id: 3, user: '赵工', action: '生成汇报PPT', resource: '项目A初步设计汇报', time: '09:05:33', status: 'warning', ip: '192.168.1.105' },
  { id: 4, user: '张工', action: '下载可研报告', resource: '可研分析_v2.docx', time: '08:45:22', status: 'success', ip: '192.168.1.102' },
  { id: 5, user: '系统', action: '自动备份', resource: '全量数据库', time: '02:00:00', status: 'success', ip: 'localhost' },
];

// 3. 图表数据
export const CHART_DATA = [
  { name: '周一', '调用次数': 400, '知识库新增': 240 },
  { name: '周二', '调用次数': 300, '知识库新增': 139 },
  { name: '周三', '调用次数': 200, '知识库新增': 180 },
  { name: '周四', '调用次数': 278, '知识库新增': 190 },
  { name: '周五', '调用次数': 189, '知识库新增': 120 },
  { name: '周六', '调用次数': 239, '知识库新增': 130 },
  { name: '周日', '调用次数': 349, '知识库新增': 210 },
];

// 通用助手定义
export const GENERAL_AGENT = {
  id: 'general_assistant',
  title: '数字总师 AI 助手',
  description: '我是您的全能设计助手，可以回答通用问题、调度其他智能体或检索全库知识。',
  category: '通用',
  icon: <Sparkles className="w-6 h-6 text-blue-600" />,
  color: 'bg-blue-100',
  welcome: '您好！我是数字总师 AI 助手。我可以帮您检索规范、分析数据，或者直接调度下方的专业工具。请问今天需要处理什么任务？'
};

// 3. 智能体工具 (用户端卡片 + 管理端配置定义)
export const AGENT_TOOLS = [
  {
    id: 'plan_feasibility',
    title: '可研概算参考',
    description: '自动解析委托任务，形成可研方向与概算框架，推荐技术方案。',
    category: '项目策划',
    icon: <Bot className="w-6 h-6 text-blue-500" />,
    color: 'bg-blue-50',
    welcome: '已加载项目策划模型。请上传委托书或输入项目基本参数，我将为您生成可研框架。',
    adminConfigType: 'cost_model', // 管理端配置类型：造价模型管理
    url: 'http://localhost:3003'
  },
  {
    id: 'plan_bid',
    title: '招标风险剖析',
    description: '语义识别招标文件关键条款，生成风险清单与废标提示。',
    category: '项目策划',
    icon: <FileSearch className="w-6 h-6 text-indigo-500" />,
    color: 'bg-indigo-50',
    welcome: '招标文件分析模式已启动。请粘贴关键条款或上传招标文件，我将识别潜在风险。',
    adminConfigType: 'risk_rules' // 管理端配置类型：风控规则
  },
  {
    id: 'schedule_network',
    title: '网络图生成器',
    description: '结合"三表"生成网络计划图，识别关键路径与影响分析。',
    category: '进度管理',
    icon: <Activity className="w-6 h-6 text-green-500" />,
    color: 'bg-green-50',
    welcome: '进度管理助手就绪。请输入关键节点时间，我将为您生成双代号网络图。',
    adminConfigType: 'prompt_only',
    url: 'http://localhost:3004'
  },
  {
    id: 'doc_diff',
    title: '专业资料比对',
    description: '上传两个文档，自动识别差异内容并生成报告。',
    category: '总结归档',
    icon: <FileSearch className="w-6 h-6 text-red-500" />,
    color: 'bg-red-50',
    welcome: '文档差异分析已启动。请上传两个文档，我将识别并展示差异内容。',
    adminConfigType: 'prompt_only',
    url: 'http://localhost:3009'
  },
  {
    id: 'doc_format',
    title: '资料智能排版',
    description: '多专业资料汇总，自动语法检查、生成目录与标准格式。',
    category: '资料汇总',
    icon: <Layers className="w-6 h-6 text-orange-500" />,
    color: 'bg-orange-50',
    welcome: '排版引擎已准备。请上传各专业文档，我将按照院标进行格式统一。',
    adminConfigType: 'templates'
  },
  {
    id: 'report_gen',
    title: '汇报材料生成',
    description: '提炼方案要点，一键生成 PPT/PDF 汇报文件。',
    category: '汇报输出',
    icon: <BarChart3 className="w-6 h-6 text-purple-500" />,
    color: 'bg-purple-50',
    welcome: '汇报生成器已就绪。请提供项目数据或设计说明，我将为您生成演示文稿大纲。',
    adminConfigType: 'templates'
  },
  {
    id: 'dwg_search',
    title: '图纸语义检索',
    description: '支持如"找冷却系统管线图"的自然语言检索与定位。',
    category: '图纸施工',
    icon: <Search className="w-6 h-6 text-teal-500" />,
    color: 'bg-teal-50',
    welcome: '图纸库已连接。您可以直接用自然语言描述您要查找的图纸细节。',
    adminConfigType: 'dwg_index' // 管理端配置类型：图纸索引
  },
  {
    id: 'project_summary',
    title: '项目总结归档',
    description: '分析全过程数据，生成自动化总结报告并归档入库。',
    category: '总结归档',
    icon: <FileText className="w-6 h-6 text-slate-500" />,
    color: 'bg-slate-50',
    welcome: '归档助手已启动。正在同步项目全过程数据，准备生成总结报告。',
    adminConfigType: 'prompt_only'
  },
  // {
  //   id: 'biddoc-tool',
  //   title: '招标文件剖析',
  //   description: '深度分析招标文件内容，提取关键条款并进行风险评估。',
  //   category: '项目策划',
  //   icon: <FileBox className="w-6 h-6 text-amber-500" />,
  //   color: 'bg-amber-50',
  //   welcome: '招标文件剖析工具已就绪。请上传招标文件，我将为您分析其中的关键条款和潜在风险。',
  //   adminConfigType: 'prompt_only',
  //   url: 'http://localhost:3006'
  // },
  // {
  //   id: 'keyan-tool',
  //   title: '可研概算参考',
  //   description: '上传参考文档，进行可研概算分析。',
  //   category: '项目策划',
  //   icon: <BarChart3 className="w-6 h-6 text-blue-500" />,
  //   color: 'bg-blue-50',
  //   welcome: '可研概算参考工具已就绪。请上传参考文档，我将为您进行可研概算分析。',
  //   adminConfigType: 'prompt_only',
  //   url: 'http://localhost:3003'
  // },
];