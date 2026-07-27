'use client'
import { QueryClient, QueryClientProvider } from 'react-query'
import NextTopLoader from 'nextjs-toploader'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { DataProvider } from '@/context/DataProjectContext'

const client = new QueryClient()

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={client}>
      <DataProvider>
        <NextTopLoader
          showSpinner={false}
          color="rgba(146, 222, 237, 1)"
          initialPosition={0.08}
          crawlSpeed={200}
          height={10}
          crawl={true}
          easing="ease"
          speed={200}
          shadow="0 0 0px hsl(229 100% 62%),0 0 0px hsl(229 100% 62%)"
          template='<div class="bar" role="bar"><div class="peg"></div></div><div class="spinner" role="spinner"><div class="spinner-icon"></div></div>'
          zIndex={1600}
          showAtBottom={false}
        />
        {children}
        <ToastContainer />
      </DataProvider>
    </QueryClientProvider>
  )
}
