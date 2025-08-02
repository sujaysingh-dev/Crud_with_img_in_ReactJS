import {Routes, Route} from 'react-router-dom'
import Footer from "./components/Footer";
import Header from "./components/Header";
import Home from "./pages/Home";
import Contact from './pages/Contact';
import Add_product from './pages/Add_product';
import NotFound from './pages/NotFound';
import Product from './pages/Product';
import Profile from './pages/Profile';
import Login from './authentication/Login';
import Register from './authentication/Register';
import Dashboard from './pages/Dashboard';

export default function App(){
  return(
    <div className="min-h-screen flex flex-col justify-between">
      <Header/>

      <div className="pt-[12vh] pb-[2vh] px-2 sm:px-12">
        <div>

          <Routes>
            <Route path='/' element={<Home/>} />
            <Route path='/contact' element={<Contact/>} />
            <Route path='/product' element={<Product/>} />
            <Route path='/add_product' element={<Add_product/>} />
            <Route path='/profile' element={<Profile/>} />
            <Route path='/login' element={<Login/>} />
            <Route path='/register' element={<Register/>} />
            <Route path='/dashboard' element={<Dashboard/>} />
            <Route path='*' element={<NotFound/>} />
          </Routes>

        </div>
      </div>

      <Footer/>
    </div>
  )
}