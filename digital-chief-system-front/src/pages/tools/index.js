/**
 * 工具页面索引
 * 所有工具页面都在这里导出
 */
import ToolPageTemplate from './ToolPageTemplate';
import GeneralAssistantPage from './GeneralAssistantPage';
import PlanFeasibilityPage from './PlanFeasibilityPage';
import PlanBidPage from './PlanBidPage';
import ScheduleNetworkPage from './ScheduleNetworkPage';
import DocFormatPage from './DocFormatPage';
import ReportGenPage from './ReportGenPage';
import DwgSearchPage from './DwgSearchPage';
import ProjectSummaryPage from './ProjectSummaryPage';
import BiddocToolPage from './BiddocToolPage';
import DocDiffPage from './DocDiffPage';
// import KeyanToolPage from './KeyanToolPage';

// 导出所有组件
export { 
  ToolPageTemplate,
  GeneralAssistantPage,
  PlanFeasibilityPage,
  PlanBidPage,
  ScheduleNetworkPage,
  DocFormatPage,
  ReportGenPage,
  DwgSearchPage,
  ProjectSummaryPage,
  BiddocToolPage,
  DocDiffPage,
  // KeyanToolPage
};

// 工具页面映射表 - 用于动态路由
export const TOOL_PAGES = {
  general_assistant: GeneralAssistantPage,
  plan_feasibility: PlanFeasibilityPage,
  plan_bid: PlanBidPage,
  schedule_network: ScheduleNetworkPage,
  doc_format: DocFormatPage,
  report_gen: ReportGenPage,
  dwg_search: DwgSearchPage,
  project_summary: ProjectSummaryPage,
  doc_diff: DocDiffPage,
  // 'biddoc-tool': BiddocToolPage,
  // 'keyan-tool': KeyanToolPage,
};