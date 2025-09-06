import {Routes, Route} from 'react-router-dom';
import Login from './Login.jsx';
import Home from './Home.jsx';

export default function App() {
    return (
        <>
            <Routes>
                <Route path='/login' element={<Login />} />
                <Route path='/home' element={<Home />} />
            </Routes>
        </>
    )
}
       
