import type { IOnCompleted, IOnData, IOnError } from './base'
import { del, get, post, ssePost } from './base'

export const fetchAppInfo = () => {
  return get('/site')
}

export const fetchConversations = () => {
  return get('/conversations')
}

export const fetchConversation = (id: string) => {
  return get(`/conversations/${id}`)
}

export const createConversation = () => {
  return post('/conversations')
}

export const renameConversation = (id: string, name: string) => {
  return post(`/conversations/${id}/name`, { name })
}

export const deleteConversation = (id: string) => {
  return del(`/conversations/${id}`)
}

export const fetchChatList = (conversationId: string) => {
  return get(`/messages?conversation_id=${conversationId}`)
}

export const sendChatMessage = (
  body: {
    inputs: Record<string, any>
    query: string
    files?: any[]
    conversation_id?: string
  },
  {
    onData,
    onCompleted,
    onError,
  }: {
    onData: IOnData
    onCompleted: IOnCompleted
    onError: IOnError
  },
) => {
  return ssePost('/chat-messages', {
    body: {
      ...body,
      response_mode: 'streaming',
    },
  }, {
    onData,
    onCompleted,
    onError,
  })
}

export const stopChatMessageResponding = (taskId: string) => {
  return post('/chat-messages/tasks/${taskId}/stop')
}

export const uploadFile = (formData: FormData) => {
  return post('/file-upload', formData, { deleteContentType: true })
}