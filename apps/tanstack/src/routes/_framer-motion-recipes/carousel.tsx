import { createFileRoute } from '@tanstack/react-router'
import { AnimatePresence, motion, MotionConfig } from 'motion/react'

export const Route = createFileRoute('/_framer-motion-recipes/carousel')({
  component: RouteComponent
})

import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import { useState } from 'react'

const images = [
  '/images/1.jpeg',
  '/images/2.jpeg',
  '/images/3.jpeg',
  '/images/4.jpeg',
  '/images/5.jpeg',
  '/images/6.jpeg'
]

function RouteComponent() {
  const [index, setIndex] = useState(0)

  const collapsedAspectRatio = 1 / 3
  const expandedAspectRatio = 3 / 2
  const margin = 6
  const gap = 2

  return (
    <MotionConfig
      transition={{
        duration: 0.7,
        ease: [0.32, 0.72, 0, 1]
      }}
    >
      <div className='relative h-full bg-black'>
        <div className='mx-auto flex h-full max-w-7xl flex-col justify-center'>
          <div className='relative overflow-hidden'>
            <motion.div className='flex' animate={{ x: `-${index * 100}%` }}>
              {images.map((image, i) => (
                <motion.img
                  src={image}
                  animate={{ opacity: i === index ? 1 : 0.3 }}
                  className='aspect-[3/2] object-cover'
                  alt='carousel'
                  key={image}
                />
              ))}
            </motion.div>

            <AnimatePresence initial={false}>
              {index > 0 && (
                <motion.button
                  initial={{
                    opacity: 0
                  }}
                  animate={{
                    opacity: 0.7
                  }}
                  exit={{
                    opacity: 0,
                    pointerEvents: 'none'
                  }}
                  whileHover={{
                    opacity: 1
                  }}
                  className='absolute top-1/2 left-2 -mt-4 flex h-8 w-8 items-center justify-center rounded-full bg-white'
                  onClick={() => setIndex(index - 1)}
                  type='button'
                >
                  <ChevronLeftIcon className='h-6 w-6 text-black' />
                </motion.button>
              )}
            </AnimatePresence>
            <AnimatePresence initial={false}>
              {index + 1 < images.length && (
                <motion.button
                  initial={{
                    opacity: 0
                  }}
                  animate={{
                    opacity: 0.7
                  }}
                  exit={{
                    opacity: 0,
                    pointerEvents: 'none'
                  }}
                  whileHover={{
                    opacity: 1
                  }}
                  className='absolute top-1/2 right-2 -mt-4 flex h-8 w-8 items-center justify-center rounded-full bg-white'
                  onClick={() => setIndex(index + 1)}
                  type='button'
                >
                  <ChevronRightIcon className='h-6 w-6 text-black' />
                </motion.button>
              )}
            </AnimatePresence>
          </div>
          <div className='absolute inset-x-0 -bottom-16 flex h-14 justify-center overflow-hidden'>
            <motion.div
              initial={false}
              className='flex'
              animate={{
                x: `-${index * (collapsedAspectRatio / expandedAspectRatio) + margin + index * gap}%`
              }}
              style={{
                aspectRatio: expandedAspectRatio,
                gap: `${gap}%`
              }}
            >
              {images.map((image, i) => (
                <motion.button
                  key={image}
                  initial={false}
                  onClick={() => setIndex(i)}
                  type='button'
                  whileHover={{
                    opacity: 1
                  }}
                  animate={index === i ? 'active' : 'inactive'}
                  variants={{
                    active: {
                      aspectRatio: expandedAspectRatio,
                      marginLeft: `${margin}%`,
                      marginRight: `${margin}%`,
                      opacity: 1
                    },
                    inactive: {
                      aspectRatio: collapsedAspectRatio,
                      marginLeft: 0,
                      marginRight: 0,
                      opacity: 0.5
                    }
                  }}
                  className='shrink-0'
                >
                  <img key={image} className='h-full object-cover' alt='carousel' src={image} />
                </motion.button>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </MotionConfig>
  )
}
