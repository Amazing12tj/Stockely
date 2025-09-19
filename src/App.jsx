import "./App.css";
  import { Routes, Route } from "react-router-dom";
import Login from "./Login";
import Signup from "./signup";
import Register from "./Register";
import Login2 from "./login2";
import RecoverPassword from "./recoverpw";
import ChangePassword from "./password";
import Dashboard from "./dashboard";
import Products from "./Products";
import ProductDescription from "./ProductDescription";
import { AppProvider } from "./context/Appcontext";
import Sell from "./Sell";
import Support from "./Support";
import Chat from "./Chat";

function App() {
  return (
    <AppProvider>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login2" element={<Login2 />} />
        <Route path="/recover-password" element={<RecoverPassword />} />
        <Route path="/password" element={<ChangePassword />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/products" element={<Products />} />
        <Route path="/sell" element={<Sell />} />
        <Route path="/support" element={<Support />} />
        <Route path="/chat/:id" element={<Chat />} />
        <Route path="/product/:productId" element={<ProductDescription />} />
      </Routes>
    </AppProvider>
  );
}

export default App;
