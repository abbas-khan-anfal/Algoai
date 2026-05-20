import { Button } from '@/components/ui/button'
import Link from 'next/link'
import React from 'react'
import { MoveRight } from 'lucide-react'

function page() {
  return (
    <div className='flex justify-center items-center h-screen'>
      <div className='w-full max-w-lg flex flex-col gap-4'>
        <h1 className='text-4xl font-medium mb-2 text-blue-500'>AlgoAI</h1>
        <p className='text-muted-foreground'>AlgoAI is a RAG-based AI application for Data Structures and Algorithms that lets you ask questions and get accurate, context-aware answers from structured learning content instantly.</p>
        <Link href="/chat">
          <Button className="py-6 px-5 cursor-pointer hover:bg-blue-500 hover:text-foreground transition-all">Get Started <MoveRight /></Button>
        </Link>
      </div>
    </div>
  )
}

export default page