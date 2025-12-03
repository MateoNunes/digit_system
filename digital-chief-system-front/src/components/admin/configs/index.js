/**
 * 工具配置页面索引
 * 所有工具配置页面都在这里导出
 */
import GeneralAssistantConfig from './GeneralAssistantConfig';
import PlanFeasibilityConfig from './PlanFeasibilityConfig';
import PlanBidConfig from './PlanBidConfig';
import ScheduleNetworkConfig from './ScheduleNetworkConfig';
import DwgSearchConfig from './DwgSearchConfig';
import DocFormatConfig from './DocFormatConfig';
import ReportGenConfig from './ReportGenConfig';
import ProjectSummaryConfig from './ProjectSummaryConfig';

// 导出所有配置组件
export {
  GeneralAssistantConfig,
  PlanFeasibilityConfig,
  PlanBidConfig,
  ScheduleNetworkConfig,
  DwgSearchConfig,
  DocFormatConfig,
  ReportGenConfig,
  ProjectSummaryConfig
};

// 工具配置映射表 - 用于动态路由
export const TOOL_CONFIG_MAP = {
  general_assistant: GeneralAssistantConfig,
  plan_feasibility: PlanFeasibilityConfig,
  plan_bid: PlanBidConfig,
  schedule_network: ScheduleNetworkConfig,
  dwg_search: DwgSearchConfig,
  doc_format: DocFormatConfig,
  report_gen: ReportGenConfig,
  project_summary: ProjectSummaryConfig,
};
