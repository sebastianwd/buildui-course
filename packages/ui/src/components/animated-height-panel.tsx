import { motion } from 'motion/react'
import { ComponentProps } from 'react'

import useMeasure from 'react-use-measure'

interface AnimateHeightPanelProps extends Omit<ComponentProps<typeof motion.div>, 'animate'> {
  children: React.ReactNode
}

export const AnimateHeightPanel = ({ children, ...props }: AnimateHeightPanelProps) => {
  const [ref, bounds] = useMeasure()

  const { transition, ...rest } = props

  return (
    <motion.div
      transition={{
        type: 'spring',
        bounce: 0.15,
        duration: 0.8,
        ...transition
      }}
      animate={{ height: bounds.height === 0 ? undefined : bounds.height }}
      {...rest}
    >
      <div ref={ref}>{children}</div>
    </motion.div>
  )
}
