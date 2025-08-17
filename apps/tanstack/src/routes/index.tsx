import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: App
})

function App() {
  return (
    <div className='flex min-h-screen flex-col items-center justify-center gap-4'>
      <h1 className='text-xl font-bold'>Pages</h1>
      <nav>
        <ul className='list-inside list-disc space-y-2'>
          <li>
            <Link to='/switch' className='text-sky-400 underline'>
              Switch
            </Link>
          </li>
          <li>
            <Link to='/selector-group' className='text-sky-400 underline'>
              Selector Group
            </Link>
          </li>
          <li>
            <Link to='/ios-slider' className='text-sky-400 underline'>
              iOS Slider
            </Link>
          </li>
          <li>
            <Link to='/animated-toast' className='text-sky-400 underline'>
              Animated Toast
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  )
}
