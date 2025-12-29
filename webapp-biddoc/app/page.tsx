'use client'

import React from 'react'
import Chat from '@/app/components/chat'
import { useAppContext } from '@/app/components/app-context'
import ConfigScence from '@/app/components/config-scence'
import LoadingAnim from '@/app/components/chat/loading-anim'

const Home = () => {
  const { appInfo, appReady } = useAppContext()

  if (!appInfo) {
    return (
      <div className='flex h-screen w-full items-center justify-center'>
        <LoadingAnim type='avatar' />
      </div>
    )
  }

  if (!appReady) {
    return <ConfigScence />
  }

  return (
    <div className="h-full w-full">
      <Chat />
    </div>
  )
}

export default Home