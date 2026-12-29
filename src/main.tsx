import {createRoot} from 'react-dom/client'
import {BrowserRouter,Routes,Route} from 'react-router'
import {ThemeProvider} from './providers/ThemeProvider'
import {AppLayout} from './AppLayout'
import './index.css'

createRoot(document.getElementById('root')!).render(
 <BrowserRouter><ThemeProvider><Routes>
  <Route element={<AppLayout/>}>
   <Route index element={<h1>Overview</h1>}/>
   {['transactions','budgets','reports','settings'].map(path=>
    <Route key={path} path={path} element={<h1>{path}</h1>}/>)}
  </Route>
 </Routes></ThemeProvider></BrowserRouter>
)