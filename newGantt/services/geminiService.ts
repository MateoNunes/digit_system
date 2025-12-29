import { ProjectTask } from "../types";

// 定义硅基流动 API 配置
const API_URL =  "https://api.siliconflow.cn/v1/chat/completions";///v1/chat/completions
// 推荐使用 Qwen 2.5 72B 或 DeepSeek V3
const MODEL_NAME = process.env.VITE_MODEL_NAME || "Qwen/Qwen3-8B";

const parsePrompt = `
你是一位专业的工程项目经理和进度计划专家。
我有三个输入资料：
1. 图纸目录（设计阶段）
2. 设备采购清单（采购阶段）
3. 建安/施工清单（施工阶段）

基于以下提供的清单摘要，生成一个科学、合理的项目网络进度计划（PERT/CPM）。
你需要基于逻辑关系进行假设：
- 图纸设计通常先于相关项的采购。
- 采购先于安装。
- 土建工程先于设备安装。

请返回一个 JSON 数组。每个任务必须包含：
- id (string, 唯一标识，如 T1, T2...)
- name (string, 简练的中文名称)
- duration (number, 天数, 估算要切合实际)
- predecessors (string数组, 前置任务的id)
- type (枚举: 'design', 'procurement', 'construction', 'milestone')
- description (string, 中文简短描述，解释任务内容)

要求：
1. 确保图是以开始/结束为核心的连通图（除了起始任务外，没有孤立节点）。
2. 创建合理的关键路径。
3. 为了可视化清晰，生成的任务数量请控制在 10 到 20 个之间。
4. 所有返回的文本必须是中文。
`;

export const generateScheduleFromInputs = async (
  drawings: string,
  equipment: string,
  construction: string
): Promise<ProjectTask[]> => {
  try {
    const apiKey = process.env.SILICONFLOW_API_KEY || "managed-by-nginx";
    // if (!apiKey || apiKey.includes('PLACEHOLDER')) {
    //   console.warn("SiliconFlow API Key not found, returning mock data.");
    //   return getMockData();
    // }

    const userContent = `
    输入 1 (图纸): ${drawings.substring(0, 1000)}...
    输入 2 (设备): ${equipment.substring(0, 1000)}...
    输入 3 (施工): ${construction.substring(0, 1000)}...
    `;

    console.log("Calling SiliconFlow API with model:", MODEL_NAME);

    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: MODEL_NAME,
        messages: [
          { role: 'system', content: parsePrompt },
          { role: 'user', content: userContent }
        ],
        temperature: 0.7,
        max_tokens: 4096,
        stream: false
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(`API Error: ${response.status} ${JSON.stringify(errorData)}`);
    }

    const data = await response.json();
    let content = data.choices?.[0]?.message?.content;

    if (!content) throw new Error("No content received from API");

    // 数据清洗：移除可能存在的 Markdown 代码块标记
    content = content.replace(/```json\n?|```/g, "").trim();

    try {
      const tasks = JSON.parse(content) as ProjectTask[];
      // 简单的校验
      if (!Array.isArray(tasks)) throw new Error("Response is not an array");
      return tasks;
    } catch (parseError) {
      console.error("JSON Parse Error:", parseError, "Raw Content:", content);
      throw new Error("Failed to parse model response as JSON");
    }

  } catch (error) {
    console.error("SiliconFlow Service Error:", error);
    // 降级处理：使用模拟数据
    // return getMockData();
  }
};

// const getMockData = (): ProjectTask[] => [
//   { id: "T1", name: "施工图设计深化", duration: 15, predecessors: [], type: "design", description: "针对现场情况完善施工图细节" },
//   { id: "T2", name: "图纸会审", duration: 5, predecessors: ["T1"], type: "design", description: "多方参与的图纸技术审查与交底" },
//   { id: "T3", name: "主要设备招标", duration: 20, predecessors: ["T2"], type: "procurement", description: "完成核心机电设备的招标采购流程" },
//   { id: "T4", name: "辅材采购", duration: 10, predecessors: ["T2"], type: "procurement", description: "完成管材、线缆等辅助材料的采购" },
//   { id: "T5", name: "基础土建施工", duration: 25, predecessors: ["T2"], type: "construction", description: "完成设备基础及预埋件施工" },
//   { id: "T6", name: "设备工厂预制", duration: 30, predecessors: ["T3"], type: "procurement", description: "厂家根据订单进行设备排产与制造" },
//   { id: "T7", name: "设备到货验收", duration: 2, predecessors: ["T6"], type: "procurement", description: "设备运抵现场并进行开箱验收" },
//   { id: "T8", name: "设备安装", duration: 15, predecessors: ["T5", "T7"], type: "construction", description: "主机及配套设备的就位与安装" },
//   { id: "T9", name: "管线敷设", duration: 10, predecessors: ["T4", "T5"], type: "construction", description: "水、电、气等管路的连接与敷设" },
//   { id: "T10", name: "系统调试", duration: 8, predecessors: ["T8", "T9"], type: "construction", description: "单机调试及系统联动测试" },
//   { id: "T11", name: "竣工验收", duration: 5, predecessors: ["T10"], type: "milestone", description: "项目整体验收并移交" }
// ];