import type { NextRequest } from 'next/server'
import { client, getInfo } from '@/app/api/utils/common'

export async function POST(request: NextRequest) {
  const body = await request.json()
  const {
    inputs,
    query,
    files,
    conversation_id: conversationId,
    response_mode: responseMode,
    user: userParam,
  } = body
  const { user } = getInfo(request, userParam)
  
  // 关键逻辑：构造 inputs.keyan 变量以支持文件上传
  // Dify 工作流变量名为 keyan，类型为 file-list
  const processedInputs = {
    ...inputs,
    keyan: files?.map((file: any) => ({
      type: 'dify',
      transfer_method: file.transfer_method,
      upload_file_id: file.upload_file_id,
      file_type: 'document'
    })) || []
  }
  const res = await client.createChatMessage(processedInputs, query, user, responseMode, conversationId, files)
  return new Response(res.data as any)
}