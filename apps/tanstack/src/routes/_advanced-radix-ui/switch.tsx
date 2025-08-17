import { Switch } from '@repo/ui/components/switch'
import { createFileRoute } from '@tanstack/react-router'
// import { useState } from 'react'

export const Route = createFileRoute('/_advanced-radix-ui/switch')({
  component: RouteComponent
})

function RouteComponent() {
  //const [enabled, setEnabled] = useState(false)

  return (
    <div className='mx-auto flex max-w-sm flex-col gap-4'>
      <p className='text-sm font-bold'>Notes: </p>
      <ul className='list-disc text-sm'>
        <li>
          Prefer to style the states of components using data- attributes supported by the data-[] syntax from Tailwind.
          <br />
          <code>data-[state=checked]:bg-sky-500</code>
        </li>
        <br />
        <li>
          Elements should usually have active states. In this case, we use <code>active:</code> to change the
          background.
        </li>
        <br />
        <li>
          <code>focus-visible:</code> is used to add a focus outline to the switch when it is focused{' '}
          <b> only with the keyboard</b>.
          <br />
          Typically you don&apos;t want the focus when you click.
        </li>
        <br />
        <li>
          <code>action</code> is used to handle the form submission. Using the native form action enables progressive
          enhancement and server-driven re-rendering (great with React Server Components). In Next.js, you can pass a
          Server Action directly to <code>action</code>.
        </li>
      </ul>
      <br />
      {/*<p>State is: {enabled ? 'enabled' : 'disabled'}</p>*/}
      <form
        action={(formData) => {
          //  const json = Object.fromEntries(formData)
          alert(
            JSON.stringify({
              enableNotifications: !!formData.get('enable-notifications')
            })
          )
        }}
      >
        <label htmlFor='enable-notifications' className='flex space-x-4'>
          <span className='font-medium'>Enable notifications</span>
          <Switch.Root
            id='enable-notifications'
            name='enable-notifications'
            /*checked={enabled}
            onCheckedChange={setEnabled}*/
            className='w-11 rounded-full bg-gray-800 p-px shadow-inner shadow-black/50 transition-[background-color] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 active:bg-gray-600 data-[state=checked]:bg-sky-500 active:data-[state=checked]:bg-sky-400'
          >
            <Switch.Thumb className='block size-6 rounded-full bg-gray-200 shadow-sm transition data-[state=checked]:translate-x-[18px] data-[state=checked]:bg-white' />
          </Switch.Root>
        </label>
        <button className='rounded-md bg-white px-4 py-2 text-gray-900' type='submit'>
          Submit
        </button>
      </form>
    </div>
  )
}
