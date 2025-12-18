import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import MainRouter from './MainRouter.jsx'
import "react-toastify/dist/ReactToastify.css";
import axios from 'axios';

axios.defaults.baseURL = "http://localhost:3000/api";
axios.defaults.withCredentials = true;


createRoot(document.getElementById('root')).render(
  // <StrictMode>
    <MainRouter />
  // </StrictMode>,
)
