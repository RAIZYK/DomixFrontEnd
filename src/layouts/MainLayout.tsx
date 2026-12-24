import { Outlet } from "react-router-dom";
import Header from "../components/Header";

export default function MainLayout() {
    return (
        <div className="min-h-screen bg-domix-cream">

            <Header />

            <main className="max-w-container mx-auto px-4 py-6">
                <Outlet />
            </main>

        </div>
    );
}