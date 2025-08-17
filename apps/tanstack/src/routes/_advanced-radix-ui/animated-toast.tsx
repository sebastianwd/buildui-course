import { Toast } from '@repo/ui/components/toast'
import { createFileRoute } from '@tanstack/react-router'
import { X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'

export const Route = createFileRoute('/_advanced-radix-ui/animated-toast')({
  component: RouteComponent
})

function RouteComponent() {
  const [toasts, setToasts] = useState<{ id: string; message: string }[]>([])
  return (
    <div className='mx-auto flex w-full max-w-sm flex-col'>
      <p>Notes:</p>
      <ul className='list-disc text-sm'>
        <li>
          The <code>asChild</code> prop allows us to use the <code>motion.li</code> component and control the animation
          if used along with the <code>forceMount</code> prop.
        </li>
        <li>
          The <code>layout</code> prop from motion is used to animate the rest of the list when a toast is added and the
          layout shifts.
        </li>
        <li>Radix Viewport can be focused with F8.</li>
      </ul>
      <button
        onClick={() => setToasts((prev) => [...prev, { id: crypto.randomUUID(), message: 'Hello, world!' }])}
        className='mt-4 rounded-md bg-blue-500 p-2 text-white'
        type='button'
      >
        Show toast
      </button>
      <Toast.Provider>
        <AnimatePresence mode='popLayout'>
          {toasts.map((toast) => (
            <Toast.Root
              key={toast.id}
              duration={100000}
              asChild
              forceMount
              onOpenChange={(open) => {
                if (!open) {
                  setToasts((prev) => prev.filter((t) => t.id !== toast.id))
                }
              }}
            >
              <motion.li
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ opacity: 0, zIndex: -1 }}
                transition={{ duration: 0.6, type: 'spring', bounce: 0 }}
                className='flex items-center justify-between rounded-md border-gray-700 bg-gray-800 px-6 py-4 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500'
                layout
              >
                <div className='flex flex-col gap-1'>
                  <Toast.Title>Toast</Toast.Title>
                  <Toast.Description>{toast.message}</Toast.Description>
                </div>
                <Toast.Close className='rounded text-gray-600 hover:text-gray-200 focus-visible:text-gray-200 focus-visible:outline focus-visible:outline-sky-500'>
                  <X className='size-5' />
                </Toast.Close>
              </motion.li>
            </Toast.Root>
          ))}
        </AnimatePresence>
        <Toast.Viewport className='fixed top-4 right-4 flex w-80 flex-col-reverse gap-3 pr-4' />
      </Toast.Provider>
    </div>
  )
}
