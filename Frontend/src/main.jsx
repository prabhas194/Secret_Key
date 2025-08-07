import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { DndProvider } from 'react-dnd'
import {HTML5Backend} from 'react-dnd-html5-backend';
import { BrowserRouter } from 'react-router-dom'
import {LocalizationProvider} from '@mui/x-date-pickers';
import {AdapterDateFns} from '@mui/x-date-pickers/AdapterDateFns'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <DndProvider backend={HTML5Backend}>

    <BrowserRouter>
    
    <App />
    </BrowserRouter>
    </DndProvider>
    </LocalizationProvider>
  </StrictMode>,
)
