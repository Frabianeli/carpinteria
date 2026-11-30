import { RouterProvider } from 'react-router'
import { routes } from './routes'
import './App.css'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const queryClient = new QueryClient();

const App = () => {
    return(
    <QueryClientProvider  client={queryClient}>
        <RouterProvider router={routes}/>
    </QueryClientProvider>
    )
}

export default App
