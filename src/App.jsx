import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./modules/home/pages/HomePage.jsx";
import NotFound from "./shared/components/NotFound.jsx";
import ProductDetails from "./modules/products/components/ProductDetails.jsx";
import Navbar from "./shared/components/NavBar.jsx";
import Footer from "./shared/components/Footer.jsx";
import BuyProductPage from "./modules/products/components/BuyProductPage.jsx";
import PaymentPage from "./modules/payments/components/PaymentPage.jsx";
function App() {

  return (
    
    <BrowserRouter>
    <Navbar />
    <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/product/:id" element={<ProductDetails />} />
    <Route path="/buy" element={<BuyProductPage />} />
    <Route path="/payment" element={<PaymentPage />} />
     <Route path="*" element={<NotFound />} />
    </Routes>
    <Footer />
    </BrowserRouter>



  )
}

export default App
