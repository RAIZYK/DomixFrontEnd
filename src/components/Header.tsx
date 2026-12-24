import { Link, useNavigate, useLocation } from "react-router-dom";
import type { FormEvent } from "react";

import logo from "../assets/logo/logo-white.svg";
import searchIcon from "../assets/icons/svg/emerald/search.svg";
import storesIcon from "../assets/icons/svg/white/stores.svg";
import cartIcon from "../assets/icons/svg/white/cart.svg";
import accountIcon from "../assets/icons/svg/white/account.svg";

export default function Header() {
    const navigate = useNavigate();
    const location = useLocation();

    const query = new URLSearchParams(location.search);

    function handleSearch(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);
        const search = String(formData.get("q") ?? "").trim();

        const params = new URLSearchParams();

        if (search) {
            params.set("q", search);
        }

        navigate(search ? `/?${params.toString()}` : "/");
    }

    return (
        <header className="w-full bg-domix-primary text-white">

            <div className="w-full min-h-[88px]
                px-4 sm:px-6 lg:px-10 2xl:px-14 py-4
                flex flex-wrap md:flex-nowrap
                items-center justify-between gap-5 lg:gap-10">

                
                <Link
                    to="/"
                    aria-label="Головна сторінка"
                    className="shrink-0"
                >
                    <img
                        src={logo}
                        alt="DOMIX"
                        className="w-32 lg:w-48"
                    />
                </Link>

                
                <form
                    onSubmit={handleSearch}
                    className="order-3 md:order-none
                        w-full md:w-auto md:flex-1 md:min-w-0
                        md:max-w-[850px] md:mx-auto
                        h-12 lg:h-[52px]
                        flex items-center
                        bg-domix-cream rounded-full
                        overflow-hidden
                        focus-within:ring-2
                        focus-within:ring-domix-mint"
                >
                    <button
                        type="submit"
                        aria-label="Шукати"
                        className="pl-5 pr-3"
                    >
                        <img
                            src={searchIcon}
                            alt=""
                            className="w-6 h-6"
                        />
                    </button>

                    <input
                        key={query.get("q") ?? ""}
                        name="q"
                        type="search"
                        defaultValue={query.get("q") ?? ""}
                        placeholder="Пошук товарів для дому..."
                        className="w-full h-full min-w-0
                            bg-transparent text-domix-ink
                            outline-none text-base pr-5"
                    />
                </form>

                
                <nav className="flex items-center
    gap-4 lg:gap-12 xl:gap-16
    shrink-0 ml-auto
    lg:mr-12 2xl:mr-16">

                    
                    <Link
                        to="/sellers"
                        aria-label="Магазини"
                        className="flex items-center gap-2
                            hover:opacity-75 transition-opacity"
                    >
                        <img
                            src={storesIcon}
                            alt=""
                            className="w-7 h-7"
                        />

                        <span className="hidden lg:inline
                            text-base font-medium">
                            Магазини
                        </span>
                    </Link>

                    
                    <Link
                        to="/cart"
                        aria-label="Кошик"
                        className="flex items-center gap-2
                            hover:opacity-75 transition-opacity"
                    >
                        <img
                            src={cartIcon}
                            alt=""
                            className="w-7 h-7"
                        />

                        <span className="hidden lg:inline
                            text-base font-medium">
                            Кошик
                        </span>
                    </Link>

                    
                    <Link
                        to="/login"
                        aria-label="Увійти"
                        className="flex items-center gap-2
                            hover:opacity-75 transition-opacity"
                    >
                        <img
                            src={accountIcon}
                            alt=""
                            className="w-7 h-7"
                        />

                        <span className="hidden lg:inline
                            text-base font-medium">
                            Увійти
                        </span>
                    </Link>

                </nav>

            </div>

        </header>
    );
}