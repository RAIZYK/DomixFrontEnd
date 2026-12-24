export const ENDPOINTS = {
    auth: {
        login: "/api/auth/login",
        register: "/api/auth/register",
        me: "/api/auth/me",
    },

    products: {
        list: "/api/products",
        byId: (id: string) => `/api/products/${id}`,
    },

    sellers: {
        list: "/api/sellers",
        byId: (id: string) => `/api/sellers/${id}`,
    },

    orders: {
        create: "/api/orders",
        byId: (id: string) => `/api/orders/${id}`,
    },
};