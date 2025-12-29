import { AnalysisResult, ChatSession } from "../types";

// const API_URL = process.env.API_URL || "/v1/chat/completions";//https://api.siliconflow.cn/v1/chat/completions
const API_URL = "https://api.siliconflow.cn/v1/chat/completions";
// 推荐使用 Qwen 2.5 72B 或 DeepSeek V3Qwen/Qwen3-8B
const MODEL_NAME = process.env.MODEL_NAME || "Qwen/Qwen3-8B";

// 1. 结构化分析服务
export const analyzeDelegatedContent = async (content: string): Promise<AnalysisResult> => {
  const apiKey = process.env.SILICONFLOW_API_KEY || "managed-by-nginx";
  // if (!apiKey) throw new Error("API Key not found");

  const systemPrompt = `
    你是一位高级战略技术顾问。
    请分析以下用户上传的委托内容/项目简报。
    你的目标是：
    1. 识别核心创新方向。
    2. 对比经典/传统解决方案与前沿/尖端解决方案。
    3. 分析可应用的具体技术，评估其适应性和潜力。
    
    请务必返回 **纯 JSON 对象**，不要包含 markdown 格式（如 \`\`\`json）。
    JSON 结构必须严格符合以下定义：
    {
      "summary": "内容的简要执行摘要 (string)",
      "innovations": [
        { "title": "string", "description": "string", "impactScore": number (0-100) }
      ],
      "comparisons": [
        { "aspect": "比较的具体方面 (string)", "classicApproach": "传统方法 (string)", "frontierApproach": "前沿方法 (string)" }
      ],
      "techAnalysis": [
        { 
          "technology": "技术名称 (string)", 
          "adaptability": number (0-100), 
          "marketPotential": number (0-100), 
          "riskLevel": "Low" | "Medium" | "High", 
          "reasoning": "简短理由 (string)" 
        }
      ]
    }
    请使用中文（简体）生成所有回复内容。
  `;

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: MODEL_NAME,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: content }
        ],
        response_format: { type: "json_object" }, // 强制 JSON 模式
        temperature: 0.7,
        max_tokens: 4096
      })
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    const jsonString = data.choices?.[0]?.message?.content;
    
    if (!jsonString) throw new Error("AI 未返回内容");

    return JSON.parse(jsonString) as AnalysisResult;
  } catch (error) {
    console.error("Analysis failed:", error);
    throw error;
  }
};

// 2. 聊天会话实现 (模拟 Google Chat 接口)
class SiliconFlowChatSession implements ChatSession {
  private history: { role: string; content: string }[] = [];
  private apiKey: string;
  private systemInstruction: string;

  constructor(apiKey: string, systemInstruction: string) {
    this.apiKey = apiKey;
    this.systemInstruction = systemInstruction;
    this.history.push({ role: 'system', content: systemInstruction });
  }

  async *sendMessageStream(message: string) {
    this.history.push({ role: 'user', content: message });

    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${this.apiKey}`
      },
      body: JSON.stringify({
        model: MODEL_NAME,
        messages: this.history, // 发送完整历史以保持上下文
        stream: true,
        temperature: 0.7
      })
    });

    if (!response.body) throw new Error("No response body");

    const reader = response.body.getReader();
    const decoder = new TextDecoder("utf-8");
    let buffer = "";
    let fullResponseText = "";

    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed || trimmed === "data: [DONE]") continue;
          if (trimmed.startsWith("data: ")) {
            try {
              const data = JSON.parse(trimmed.slice(6));
              const delta = data.choices?.[0]?.delta?.content;
              if (delta) {
                fullResponseText += delta;
                yield { text: delta };
              }
            } catch (e) {
              console.warn("Stream parse error", e);
            }
          }
        }
      }
    } finally {
      // 对话结束后，将完整的 AI 回复加入历史
      this.history.push({ role: 'assistant', content: fullResponseText });
    }
  }
}

export const createChatSession = (initialContext: string): ChatSession => {
  const apiKey = process.env.SILICONFLOW_API_KEY || "managed-by-nginx";
  // if (!apiKey) throw new Error("API Key not found");

  const systemPrompt = `你是一位专家顾问，正在讨论具体的项目简报。
  项目简报已经过分析。
  项目背景：${initialContext.substring(0, 3000)}...
  
  请保持专业、有洞察力和“高屋建瓴”的语气。
  重点关注可行性、战略和技术细节。
  请使用中文进行回答。`;

  return new SiliconFlowChatSession(apiKey, systemPrompt);
};
