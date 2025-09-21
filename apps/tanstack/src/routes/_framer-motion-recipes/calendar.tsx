import { AnimateHeightPanel } from '@repo/ui/components/animated-height-panel'
import { cn } from '@repo/ui/utils/cn'
import { createFileRoute } from '@tanstack/react-router'
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameMonth,
  parse,
  startOfMonth,
  startOfWeek,
  subMonths
} from 'date-fns'
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import { AnimatePresence, motion, MotionConfig } from 'motion/react'
import { useState } from 'react'

export const Route = createFileRoute('/_framer-motion-recipes/calendar')({
  component: RouteComponent
})

const variants = {
  enter: (direction: -1 | 1) => ({
    x: `${100 * direction}%`,
    opacity: 0
  }),
  middle: {
    x: '0%',
    opacity: 1
  },
  exit: (direction: -1 | 1) => ({
    x: `${-100 * direction}%`,
    opacity: 0
  })
}

const removeVariants = {
  exit: {
    visibility: 'hidden'
  }
}

function RouteComponent() {
  const [monthString, setMonthString] = useState(format(new Date(), 'yyyy-MM'))
  const [isAnimating, setIsAnimating] = useState(false)
  const month = parse(monthString, 'yyyy-MM', new Date())

  const [direction, setDirection] = useState<-1 | 1>(-1)

  function nextMonth() {
    if (isAnimating) return
    setIsAnimating(true)
    setDirection(1)
    const next = addMonths(month, 1)

    setMonthString(format(next, 'yyyy-MM'))
  }

  function previousMonth() {
    if (isAnimating) return
    setIsAnimating(true)
    setDirection(-1)
    const previous = subMonths(month, 1)

    setMonthString(format(previous, 'yyyy-MM'))
  }

  const days = eachDayOfInterval({
    start: startOfWeek(startOfMonth(month)),
    end: endOfWeek(endOfMonth(month))
  })

  return (
    <MotionConfig transition={{ duration: 0.5 }}>
      <div className='flex min-h-screen w-full items-start bg-stone-800 pt-16 text-stone-900'>
        <div className='relative mx-auto w-full max-w-md overflow-hidden rounded-2xl bg-white'>
          <div className='py-8'>
            <div className='flex flex-col justify-center rounded text-center'>
              <AnimateHeightPanel>
                <AnimatePresence
                  onExitComplete={() => setIsAnimating(false)}
                  mode='popLayout'
                  initial={false}
                  custom={direction}
                >
                  <motion.div key={monthString} initial='enter' animate='middle' exit='exit'>
                    <header className='relative flex justify-between px-8'>
                      <motion.button
                        type='button'
                        className='z-10 rounded-full p-1.5 hover:bg-stone-100'
                        onClick={previousMonth}
                        variants={removeVariants}
                      >
                        <ChevronLeftIcon className='h-4 w-4' />
                      </motion.button>
                      <motion.p
                        variants={variants}
                        key={monthString}
                        custom={direction}
                        className='absolute inset-0 flex items-center justify-center font-semibold'
                      >
                        {format(month, 'MMMM yyyy')}
                      </motion.p>
                      <motion.button
                        type='button'
                        className='z-10 rounded-full p-1.5 hover:bg-stone-100'
                        onClick={nextMonth}
                        variants={removeVariants}
                      >
                        <ChevronRightIcon className='h-4 w-4' />
                      </motion.button>
                      <div
                        className='absolute inset-0'
                        style={{
                          backgroundImage:
                            'linear-gradient(to right, white 10%, transparent 30%, transparent 70%, white 90%)'
                        }}
                      ></div>
                    </header>
                    <motion.div
                      transition={{ duration: 0 }}
                      variants={removeVariants}
                      className='mt-6 grid grid-cols-7 gap-y-6 px-8'
                    >
                      {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, i) => (
                        <span key={i} className='flex items-center justify-center font-medium text-stone-500'>
                          {day}
                        </span>
                      ))}
                    </motion.div>
                    <motion.div custom={direction} variants={variants} className='mt-6 grid grid-cols-7 gap-y-6 px-8'>
                      {days.map((day) => (
                        <span
                          key={format(day, 'yyyy-MM-dd')}
                          className={cn(
                            'flex items-center justify-center font-semibold',
                            isSameMonth(day, month) ? '' : 'text-stone-300'
                          )}
                        >
                          {format(day, 'd')}
                        </span>
                      ))}
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
              </AnimateHeightPanel>
            </div>
          </div>
        </div>
      </div>
    </MotionConfig>
  )
}
