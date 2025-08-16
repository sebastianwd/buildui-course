import { createRootRouteWithContext, HeadContent, Outlet, Scripts } from '@tanstack/react-router'

import appCss from '~/global.css?url'

const App = () => {
  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  )
}

export const Route = createRootRouteWithContext()({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8'
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1'
      },
      {
        title: 'TanStack Start Starter'
      }
    ],
    links: [{ rel: 'stylesheet', href: appCss, blocking: 'render' }]
  }),
  component: App
})

const RootDocument = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang='en' className='bg-zinc-900 text-white'>
      <head>
        <noscript>
          <link rel='stylesheet' href={appCss} />
        </noscript>
        <HeadContent />
      </head>
      <body className='flex min-h-dvh flex-col items-center justify-center px-10'>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
