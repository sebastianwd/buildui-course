import { Icon } from '@iconify/react'
import { createFileRoute } from '@tanstack/react-router'
import { CheckIcon } from 'lucide-react'
import type { Transition } from 'motion/react'
import { AnimatePresence, motion, MotionConfig } from 'motion/react'
import { createContext, useContext, useState } from 'react'
import useMeasure from 'react-use-measure'

export const Route = createFileRoute('/_framer-motion-recipes/resizable-panel')({
  component: RouteComponent
})

const transition = { type: 'tween', ease: 'easeInOut', duration: 0.4 } as const

function RouteComponent() {
  const [status, setStatus] = useState('idle')
  const [ref, bounds] = useMeasure()

  return (
    <MotionConfig transition={transition}>
      <div className='flex min-h-screen w-full flex-col items-start bg-zinc-900 pt-28'>
        <div className='mx-auto w-full max-w-md'>
          <div className='overflow-hidden rounded-2xl border border-zinc-700 bg-zinc-800'>
            <div className='px-8 pt-8'>
              <p className='text-lg text-white'>Reset password</p>
            </div>

            <motion.div
              transition={{
                type: 'spring',
                bounce: 0.15,
                duration: 0.8
              }}
              animate={{ height: bounds.height === 0 ? undefined : bounds.height }}
            >
              <div ref={ref}>
                <AnimatePresence mode='popLayout'>
                  {status === 'idle' || status === 'saving' ? (
                    <motion.div
                      key='a'
                      exit={{
                        opacity: 0
                      }}
                      transition={{
                        ...transition,
                        duration: transition.duration / 2
                      }}
                    >
                      <Form
                        onSubmit={async () => await delay(1000)}
                        afterSave={() => setStatus('success')}
                        className='p-8'
                      >
                        <p className='text-sm text-zinc-400'>Enter your email to get a password reset link:</p>
                        <div className='mt-3'>
                          <input
                            className='block w-full rounded border-none bg-white p-2 text-slate-900'
                            type='email'
                            required
                            defaultValue='sam@buildui.com'
                          />
                        </div>
                        <div className='mt-8 text-right'>
                          <Form.Button className='rounded bg-indigo-500 px-5 py-2 text-sm font-medium text-white'>
                            Email me my link
                          </Form.Button>
                        </div>
                      </Form>
                    </motion.div>
                  ) : (
                    <motion.div
                      transition={{
                        ...transition,
                        duration: transition.duration / 2,
                        delay: transition.duration / 2
                      }}
                      key='b'
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      <p className='p-8 text-sm text-zinc-400'>Email sent! Check your inbox to continue.</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>

          <p className='mt-8 text-sm text-zinc-500'>
            <span className='underline'>Reach out</span> to us if you need more help.
          </p>
        </div>
      </div>
    </MotionConfig>
  )
}

const formContext = createContext<{ status: string }>({ status: 'idle' })

function Form({
  onSubmit,
  afterSave,
  children,
  ...props
}: {
  onSubmit: () => Promise<void>
  afterSave: () => void
  children: React.ReactNode
} & React.FormHTMLAttributes<HTMLFormElement>) {
  const [status, setStatus] = useState('idle')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('saving')
    await onSubmit()
    setStatus('success')
    await delay(1250)
    afterSave()
  }

  return (
    <formContext.Provider value={{ status }}>
      <form onSubmit={handleSubmit} {...props}>
        <fieldset disabled={status !== 'idle'}>{children}</fieldset>
      </form>
    </formContext.Provider>
  )
}

Form.Button = function FormButton({ children, className, ...rest }: { children: React.ReactNode; className: string }) {
  const { status } = useContext(formContext)

  const disabled = status !== 'idle'

  return (
    <MotionConfig transition={{ ...transition, duration: 0.15 }}>
      <button
        type='submit'
        disabled={disabled}
        className={`${className} relative transition duration-200 ${
          disabled ? '[--bg-opacity:80%]' : 'hover:[--bg-opacity:80%]'
        }`}
        {...rest}
      >
        <AnimatePresence mode='wait'>
          {status === 'saving' && (
            <motion.div
              key='a'
              initial={false}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className='absolute inset-0 flex justify-center py-2'
            >
              <Icon icon='mdi:loading' className='h-full animate-spin' />
            </motion.div>
          )}

          {status === 'success' && (
            <motion.div
              key='b'
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className='absolute inset-0 flex justify-center py-2'
            >
              <CheckIcon className='h-full' />
            </motion.div>
          )}
        </AnimatePresence>
        <span className={status === 'idle' ? '' : 'invisible'}>{children}</span>
      </button>
    </MotionConfig>
  )
}

async function delay(ms: number) {
  await new Promise((resolve) => setTimeout(resolve, ms))
}
