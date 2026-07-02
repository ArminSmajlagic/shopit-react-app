import './App.css'
import {BrowserRouter, Route, Routes} from "react-router-dom";
import {Home} from "./pages/Home.tsx";
import {Account} from "./pages/User/Account.tsx";
import {Orders} from "./pages/User/Orders.tsx";
import {Cart} from "./pages/User/Cart.tsx";
import {Product} from "./pages/Product/Product.tsx";
import {Products} from "./pages/Product/Products.tsx";
import {Login} from "./pages/Auth/Login.tsx";
import {Register} from "./pages/Auth/Register.tsx";
import {Page404} from "./pages/404_Page.tsx";
import {Navbar} from "./components/Nav/Navbar.tsx";

function App() {
  return (
    <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/home" element={<Home/>} />
        <Route path="/account" element={<Account/>} />
        <Route path="/orders" element={<Orders/>} />
        <Route path="/cart" element={<Cart/>} />
        <Route path="/product/:id" element={<Product/>} />
        <Route path="/products" element={<Products/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
        <Route path="*" element={<Page404/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
