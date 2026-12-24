import {
    BrowserRouter,
    Routes,
    Route,
    Link,
} from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import CatalogPage from "./pages/CatalogPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import SellersPage from "./pages/SellersPage";
import SellerStorePage from "./pages/SellerStorePage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                <Route element={<MainLayout />}>

                    <Route index element={<CatalogPage />} />

                    <Route
                        path="products/:id"
                        element={<ProductDetailPage />}
                    />

                    <Route
                        path="sellers"
                        element={<SellersPage />}
                    />

                    <Route
                        path="sellers/:id"
                        element={<SellerStorePage />}
                    />

                    <Route path="cart" element={<CartPage />} />

                    <Route
                        path="checkout"
                        element={<CheckoutPage />}
                    />

                    <Route path="login" element={<LoginPage />} />

                    <Route
                        path="register"
                        element={<RegisterPage />}
                    />

                    <Route
                        path="*"
                        element={
                            <div className="py-10 text-center">
                                <h1 className="text-2xl font-bold">
                                    Сторінку не знайдено
                                </h1>
                                <Link
                                    to="/"
                                    className="text-domix-primary underline"
                                >
                                    Повернутися до каталогу
                                </Link>
                            </div>
                        }
                    />

                </Route>

            </Routes>
        </BrowserRouter>
    );
}

export default App;