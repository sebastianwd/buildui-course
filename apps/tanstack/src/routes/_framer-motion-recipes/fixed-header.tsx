/* eslint-disable jsx-a11y/anchor-is-valid */
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_framer-motion-recipes/fixed-header')({
  component: RouteComponent
})

import { motion, useMotionTemplate, useMotionValue, useMotionValueEvent, useScroll, useTransform } from 'motion/react'

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max)

const useBoundedScroll = (bounds: number) => {
  const { scrollY } = useScroll()
  const scrollYBounded = useMotionValue(0)
  const scrollYBoundedProgress = useTransform(scrollYBounded, [0, bounds], [0, 1])

  useMotionValueEvent(scrollY, 'change', (current) => {
    const previous = scrollY.getPrevious() // Get previous scroll position
    const diff = current - (previous ?? 0) // Calculate scroll delta (+ = down, - = up)

    const newScrollYBounded = scrollYBounded.get() + diff
    scrollYBounded.set(clamp(newScrollYBounded, 0, bounds))
  })
  return { scrollYBounded, scrollYBoundedProgress }
}

function RouteComponent() {
  const { scrollYBoundedProgress } = useBoundedScroll(400)
  const scrollYBoundedProgressThrottled = useTransform(scrollYBoundedProgress, [0, 0.5, 1], [0, 0, 1])

  const height = useTransform(scrollYBoundedProgressThrottled, [0, 1], [80, 50])
  const opacity = useTransform(scrollYBoundedProgressThrottled, [0, 1], [1, 0])

  return (
    <div className='mx-auto flex w-full max-w-3xl flex-1 overflow-hidden text-slate-600'>
      <div className='z-0 flex-1 overflow-y-scroll'>
        {/* Motion element that animates height based on scroll - MotionValues update outside React renders */}
        <motion.header
          style={{
            height,
            backgroundColor: useMotionTemplate`rgba(255, 255, 255, ${useTransform(scrollYBoundedProgressThrottled, [0, 1], [1, 0.1])})`
          }}
          className='fixed inset-x-0 flex h-20 bg-white shadow backdrop-blur-md'
        >
          <div className='mx-auto flex w-full max-w-3xl items-center justify-between px-8'>
            <motion.p
              style={{
                scale: useTransform(scrollYBoundedProgressThrottled, [0, 1], [1, 0.9])
              }}
              className='flex origin-left items-center text-xl font-semibold uppercase'
            >
              <span className='-ml-1.5 inline-block -rotate-90 text-[10px] leading-[0]'>The</span>
              <span className='-ml-1 text-2xl tracking-[-.075em]'>Daily Bugle</span>
            </motion.p>
            <motion.nav className='flex space-x-4 text-xs font-medium text-slate-400' style={{ opacity }}>
              <a href='#'>News</a>
              <a href='#'>Sports</a>
              <a href='#'>Culture</a>
            </motion.nav>
          </div>
        </motion.header>

        <main className='px-8 pt-28'>
          <div className='mt-8 space-y-6'>
            <div className='rounded bg-slate-200 p-4'>
              <p>Notes: </p>
              <ul className='list-inside list-disc space-y-2'>
                <li>
                  <code>useScroll</code> is used to listen to the scrollY motion value and update the height of the
                  header. It doesn&apos;t trigger re-renders when declared.
                </li>
                <li>
                  Since motion values are not usual React state. We can use useTransform or useMotionValue and set a
                  value to it.
                </li>
              </ul>
            </div>
            {[...Array(2).keys()].map((i) => (
              <div key={i} className='space-y-2 text-sm'>
                <p className='h-4 w-5/6 rounded bg-slate-200' />
                <p className='h-4 rounded bg-slate-200' />
                <p className='h-4 w-4/6 rounded bg-slate-200' />
              </div>
            ))}
            <div className='h-64 rounded bg-slate-200'></div>
            {[...Array(90).keys()].map((i) => (
              <div key={i} className='space-y-2 text-sm'>
                <p className='h-4 w-5/6 rounded bg-slate-200' />
                <p className='h-4 rounded bg-slate-200' />
                <p className='h-4 w-4/6 rounded bg-slate-200' />
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}
