import { AIAnalysis } from "../types";

// 定义硅基流动 API 配置
const API_URL = process.env.API_URL || "https://api.siliconflow.cn/v1/chat/completions";///v1/chat/completions
// 推荐使用 Qwen 2.5 72B 或 DeepSeek V3
const MODEL_NAME = process.env.MODEL_NAME || "Qwen/Qwen3-8B";

export const summarizeContent = async (content: string): Promise<string> => {
  try {
    const prompt = `请简洁明了地总结以下文档的核心内容（300字以内）：\n\n${content.substring(0, 8000)}`;

    const apiKey = process.env.SILICONFLOW_API_KEY || "managed-by-nginx";
    // if (!apiKey) {
    //   throw new Error("SiliconFlow API Key not found");
    // }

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
          { role: 'user', content: prompt }
        ],
        temperature: 0.7,
        max_tokens: 2048,
        stream: false
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(`API Error: ${response.status} ${JSON.stringify(errorData)}`);
    }

    const data = await response.json();
    let contentResponse = data.choices?.[0]?.message?.content;

    if (!contentResponse) throw new Error("No content received from API");

    return contentResponse;
  } catch (error) {
    console.error("SiliconFlow Service Error:", error);
    return "总结生成失败。";
  }
};

export const analyzeOverallImpact = async (contentA: string, contentB: string): Promise<string> => {
  try {
    const prompt = `
      对比以下原始文档和修改后的文档。请从整体角度分析：
      1. 这些改动整体上带来了哪些好处？
      2. 是否存在潜在的风险或坏处？
      3. 总体改进建议。
      
      原始文档片段：
      ${contentA.substring(0, 4000)}
      
      修改后的文档片段：
      ${contentB.substring(0, 4000)}
    `;

    const apiKey = process.env.SILICONFLOW_API_KEY || "managed-by-nginx";
    // if (!apiKey) {
    //   throw new Error("SiliconFlow API Key not found");
    // }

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
          { role: 'user', content: prompt }
        ],
        temperature: 0.7,
        max_tokens: 2048,
        stream: false
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(`API Error: ${response.status} ${JSON.stringify(errorData)}`);
    }

    const data = await response.json();
    let contentResponse = data.choices?.[0]?.message?.content;

    if (!contentResponse) throw new Error("No content received from API");

    return contentResponse;
  } catch (error) {
    console.error("SiliconFlow Service Error:", error);
    return "全局分析失败。";
  }
};

/**
 * 分析特定代码/文本块的差异
 */
export const analyzeDiffBlock = async (contextA: string, contextB: string): Promise<AIAnalysis[]> => {
  const prompt = `
    你是专家级文档分析师。对比以下两个特定的内容片段并识别差异。
    
    原始片段：
    ${contextA}
    
    新片段：
    ${contextB}
    
    请输出 JSON 数组，详细解析该片段内的关键变更（如果该片段内没有实质性变更则返回空数组）：
    [{
      "id": "unique_id",
      "title": "变更标题",
      "description": "简要描述变更内容",
      "impact": "High/Medium/Low",
      "category": "Logic/Style/Content/Security",
      "lineRange": [0, 0],
      "benefits": "这一处改动的好处",
      "drawbacks": "这一处改动的潜在问题或坏处",
      "suggestions": "进一步的优化建议"
    }]
  `;

  try {
    const apiKey = process.env.SILICONFLOW_API_KEY || "managed-by-nginx";
    // if (!apiKey) {
    //   throw new Error("SiliconFlow API Key not found");
    // }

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
          { role: 'user', content: prompt }
        ],
        temperature: 0.7,
        max_tokens: 2048,
        stream: false
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(`API Error: ${response.status} ${JSON.stringify(errorData)}`);
    }

    const data = await response.json();
    let contentResponse = data.choices?.[0]?.message?.content;

    if (!contentResponse) throw new Error("No content received from API");

    // 数据清洗：移除可能存在的 Markdown 代码块标记
    contentResponse = contentResponse.replace(/```json\n?|```/g, "").trim();

    try {
      const result = JSON.parse(contentResponse) as AIAnalysis[];
      // 简单的校验
      if (!Array.isArray(result)) throw new Error("Response is not an array");
      return result;
    } catch (parseError) {
      console.error("JSON Parse Error:", parseError, "Raw Content:", contentResponse);
      throw new Error("Failed to parse model response as JSON");
    }
  } catch (error) {
    console.error("SiliconFlow Service Error:", error);
    return [];
  }
};
