import { cn } from '@repo/ui/utils/cn'
import { createFileRoute } from '@tanstack/react-router'
import { Archive, MailIcon } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'

export const Route = createFileRoute('/_framer-motion-recipes/email-client')({
  component: RouteComponent
})

import { useState } from 'react'

const titles = [
  ["Apple's newest iPhone is here", 'Watch our July event'],
  ["Nintendo's Newsletter for July", 'Introducing Strike, a 5-on-5 soccer game'],
  ['Your funds have been processed', 'See your latest deposit online'],
  ['This Week in Sports', 'The finals are heating up'],
  ['Changelog update', 'Edge subroutines and more'],
  ['React Hawaii is here!', 'Time for fun in the sun']
]

function RouteComponent() {
  const [messages, setMessages] = useState([...Array(9).keys()])
  const [selectedMessages, setSelectedMessages] = useState<number[]>([])

  function addMessage() {
    const newId = (messages.at(-1) || 0) + 1
    setMessages((messages) => [...messages, newId])
  }

  function archiveMessage() {
    setMessages((messages) => messages.filter((id) => !selectedMessages.includes(id)))
    setSelectedMessages([])
  }

  function toggleMessage(mid: number) {
    setSelectedMessages((prev) => {
      if (prev.includes(mid)) {
        return prev.filter((id) => id !== mid)
      }
      return [...prev, mid]
    })
  }

  return (
    <div className='flex h-screen w-7xl max-w-screen flex-col items-center justify-center overscroll-y-contain bg-gradient-to-br from-slate-700 to-slate-900 px-6 py-8 text-slate-600'>
      <div className='mb-8 w-full max-w-3xl text-white'>
        <p>Notes:</p>
        <ul className='list-inside list-disc space-y-2'>
          <li>
            When animating stuff like height auto, we should avoid adding spacing properties like paddinng to the
            element.
          </li>
        </ul>
      </div>
      <div className='mx-auto flex w-full max-w-3xl flex-1 overflow-hidden rounded-2xl bg-white'>
        <div className='flex w-[45%] flex-col bg-slate-50 py-2'>
          <div className='border-b px-5'>
            <div className='flex justify-between py-2 text-right'>
              <button
                type='button'
                onClick={addMessage}
                className='-mx-2 rounded px-2 py-1 text-slate-400 hover:text-slate-500 active:bg-slate-200'
              >
                <MailIcon className='h-5 w-5' />
              </button>
              <button
                type='button'
                onClick={archiveMessage}
                className='-mx-2 rounded px-2 py-1 text-slate-400 hover:text-slate-500 active:bg-slate-200'
              >
                <Archive className='h-5 w-5' />
              </button>
            </div>
          </div>
          <ul className='overflow-y-scroll px-3 pt-2'>
            <AnimatePresence initial={false}>
              {[...messages].reverse().map((mid) => (
                <motion.li
                  initial={{
                    opacity: 0,
                    height: 0
                  }}
                  animate={{
                    opacity: 1,
                    height: 'auto'
                  }}
                  exit={{
                    opacity: 0,
                    height: 0
                  }}
                  transition={{
                    opacity: {
                      duration: 0.2
                    }
                  }}
                  key={mid}
                  className='relative'
                >
                  <div className='py-0.5'>
                    <button
                      type='button'
                      onClick={() => toggleMessage(mid)}
                      className={cn(
                        selectedMessages.includes(mid) ? 'bg-blue-500' : 'hover:bg-slate-200',
                        'block w-full cursor-pointer truncate rounded px-3 py-3 text-left'
                      )}
                    >
                      <p
                        className={cn(
                          selectedMessages.includes(mid) ? 'text-white' : 'text-slate-500',
                          'truncate text-sm font-medium'
                        )}
                      >
                        {titles[mid % titles.length]?.[0]}
                      </p>
                      <p
                        className={cn(
                          selectedMessages.includes(mid) ? 'text-white' : 'text-slate-400',
                          'truncate text-xs'
                        )}
                      >
                        {titles[mid % titles.length]?.[1]}
                      </p>
                    </button>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>
        <div className='flex-1 overflow-y-scroll border-l px-8 py-8'>
          <div className='mt-8 space-y-6'>
            {[...Array(9).keys()].map((i) => (
              <div key={i} className='space-y-2 text-sm'>
                <p className='h-4 w-5/6 rounded bg-slate-100' />
                <p className='h-4 rounded bg-slate-100' />
                <p className='h-4 w-4/6 rounded bg-slate-100' />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
