import { useEffect } from "react";

import {
    BrowserRouter,
    Routes,
    Route,
    Link,
} from "react-router-dom";

import { Toaster } from "react-hot-toast";

import { useAuthStore } from "./store/authStore";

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
    const checkAuth = useAuthStore(
        (state) => state.checkAuth
    );

    useEffect(() => {
        void checkAuth();
    }, [checkAuth]);

    return (
        <BrowserRouter>

            <Toaster
                position="top-right"
                toastOptions={{
                    duration: 3000,
                    style: {
                        background: "#FFFFFF",
                        color: "#202A26",
                        borderRadius: "12px",
                        padding: "16px",
                    },
                }}
            />

            <Routes>

                <Route element={<MainLayout />}>

                    <Route
                        index
                        element={<CatalogPage />}
                    />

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

                    <Route
                        path="cart"
                        element={<CartPage />}
                    />

                    <Route
                        path="checkout"
                        element={<CheckoutPage />}
                    />

                    <Route
                        path="login"
                        element={<LoginPage />}
                    />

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