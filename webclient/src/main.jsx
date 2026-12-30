//connecting back with front: https://www.geeksforgeeks.org/reactjs/how-to-connect-django-with-reactjs/

import './index.css'
import ReactDOM from 'react-dom/client';
import { Route, Routes, useNavigate, BrowserRouter } from "react-router-dom";

import SideNav from "./SideNav";
import Search from "./Search";
import Saved from "./pages/Saved";
import Organize from "./pages/Organize";
import Settings from "./pages/Settings";
import DisplayError from './components/displayError';

import PWABadge from './components/PWABadge.jsx'


const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <BrowserRouter>
    <PWABadge /> 
    <div style={{ display: 'flex' }}>
            <SideNav />
            <main style={{ flex: 1 }}>
                <Routes> 
                    <Route path="/nearspark" element={<Search />} />
                    <Route path="/nearspark/saved" element={<Saved />} />
                    <Route path="/nearspark/settings" element={<Settings />} />
                    <Route path="/nearspark/organize" element={<Organize />} />
                </Routes>
            </main>
        </div>
  </BrowserRouter>
)
