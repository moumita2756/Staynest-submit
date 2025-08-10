
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import Homestaydetails from "./components/Homestaydetails";
import MyBookings from './components/MyBookings';
import Viewdetails from './components/Viewdetails';
import Admin from "./pages/Admin";
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import PaymentPage from './components/PaymentPage';
import PrivateRoute from './utils/PrivateRoute';

const App = () => {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path='/register' element={<Register />} />
        <Route path='/login' element={<Login />} />


       <Route element ={<PrivateRoute/>}>

        <Route path='/home' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/homestay/:id' element={<Homestaydetails />} />
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/bookings' element={<MyBookings />} />
        <Route path='/admin' element={<Admin />} />
        <Route path="/view/:id" element={<Viewdetails />} />
        <Route path="/payment" element={<PaymentPage />} />


      </Route>

      </Routes>
    </BrowserRouter>
  );
};

export default App;
