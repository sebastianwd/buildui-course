import { Slider } from '@repo/ui/components/slider'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/_advanced-radix-ui/ios-slider')({
  component: RouteComponent
})

function RouteComponent() {
  const [value, setValue] = useState([50])
  return (
    <div className='mx-auto flex w-full max-w-sm flex-col'>
      <form
        action={(formData) => {
          const data = Object.fromEntries(formData)

          alert(JSON.stringify(data))
        }}
        className='space-y-8'
      >
        <p>
          This component overrides the default behavior of the Radix slider so the thumb is not moved when we click,
          only when we start moving the pointer.
        </p>
        <p className='text-sm font-bold'>Notes:</p>
        <ul className='list-disc text-sm'>
          <li>Headless components take care of the accessibility while giving us a blank slate to work with.</li>
          <li>Using margins for changing sizes in animations is a good idea.</li>
          <li>
            <code>touch-none</code> disables the default touch behavior (like scrolling by dragging) that we might not
            want in some interactive elements.
          </li>
          <li>
            <code>select-none</code> disables the default text selection behavior and the ios zoom behavior when
            pressing down the touch screen for a while.
          </li>
          <li>
            <code>group-has-</code> is a nice utility to style sibling elements within the same parent with a group
            class.
          </li>
          <li>
            Radix programatically focus the thumb when we click, and that triggers the <code>:focus-visible</code>,
            which we don&apos;t want. We fix it by adding a separate state to check if the pressing is by using the
            pointer.
          </li>
          <li>
            Some events like <code>onPointerDown</code> contain properties like <code>clientX</code> and{' '}
            <code>clientY</code> that we can use to get the position of the pointer at the time of the event (relative
            to the full size of the screen).
          </li>
          <li>
            The property <code>buttons</code> of the event represents the state of the mouse buttons. We can use it to
            check if the left button is pressed.
          </li>
        </ul>
        <Slider name='radix-slider' value={value} onValueChange={setValue} />
        <button
          type='submit'
          className='rounded bg-blue-500 px-3 py-1 text-sm font-semibold text-white hover:bg-blue-400 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-blue-500'
        >
          Save {value[0]}
        </button>
      </form>
    </div>
  )
}
