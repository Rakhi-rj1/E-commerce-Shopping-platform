import React from 'react';
import './App.css';
import { Route,Routes } from 'react-router-dom';
import Nav from './components/nav component/nav';
import Footer from './components/footer component/footer';
import Home from './components/home component/home';
import About from './components/about component/about.js';
import Cloths from './components/cloths component/cloths.js';
import Order from './components/order component/order.js';
import Order1 from './components/order component/order1.js';
import Checkout from './components/checkout component/checkout.js';
import Contact from './components/contact component/contact.js';
import Register from './components/register component/register.js';
import Login from './components/login component/login.js';
import Admin from './components/admin component/admin.js';
import User from './components/user component/user.js';
import Logout from './components/logout component/logout.js';
import Manageusers from './components/manageuser component/manageuser.js';
import EPUser from './components/editProfile component/epUser.js';
import CPUser from './components/changePassword component/cpUser.js'
import EPAdmin from './components/editProfile component/epAdmin.js';
import CPAdmin from './components/changePassword component/cpAdmin.js'
import Success from './components/success component/success.js';
import Failed from './components/failed component/failed.js';
function App() {
  return (
    <>
    <Nav/>
    
    <Routes>
      <Route path='' element={<Home/>}></Route>
      <Route path='/about' element={<About />}></Route>
      <Route path='/clothing' element={<Cloths />}></Route>
      <Route path='/order' element={<Order />}></Route>
      <Route path='/checkout' element={<Checkout />}></Route>
      <Route path='/contact' element={<Contact />}></Route>
      <Route path='/register' element={<Register />}></Route>
      <Route path='/login' element={<Login />}></Route>
      <Route path='/admin' element={<Admin />}></Route>
      <Route path='/user' element={<User />}></Route>
      <Route path='/logout' element={<Logout />}></Route>
      <Route path='/manageusers' element={<Manageusers />}></Route>
      <Route path='/editprofile' element={<EPAdmin />}></Route>
      <Route path='/editprofile' element={<EPUser />}></Route>
      <Route path='/changepassword' element={<CPAdmin />}></Route>
      <Route path='/changepassword' element={<CPUser />}></Route>
      <Route path='/success' element={<Success />}></Route>
      <Route path='/failed' element={<Failed />}></Route>
      <Route path='/vieworder' element={<Order1 />}></Route>

    </Routes>

    <Footer/>
    </>
  );
}

export default App;
