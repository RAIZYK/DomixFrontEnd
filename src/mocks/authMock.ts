import type {
    User,
    LoginRequest,
    RegisterRequest,
    AuthResponse,
} from "../types/auth";

interface MockUser {
    user: User;
    password: string;
}

const users: MockUser[] = [
    {
        user: {
            id: "1",
            email: "test@domix.com",
            roles: ["buyer"],
        },
        password: "123456",
    },
];

const sessions = new Map<string, User>();

function delay() {
    return new Promise((resolve) => {
        setTimeout(resolve, 500);
    });
}

// Реєстрація
export async function mockRegister(
    data: RegisterRequest
): Promise<User> {

    await delay();

    const email = data.email.trim().toLowerCase();

    const existingUser = users.find(
        (item) => item.user.email === email
    );

    if (existingUser) {
        throw new Error(
            "Користувач із такою поштою вже існує"
        );
    }

    const newUser: User = {
        id: crypto.randomUUID(),
        email,
        roles: ["buyer"],
    };

    users.push({
        user: newUser,
        password: data.password,
    });

    return newUser;
}

// Вхід
export async function mockLogin(
    data: LoginRequest
): Promise<AuthResponse> {

    await delay();

    const email = data.email.trim().toLowerCase();

    const foundUser = users.find(
        (item) =>
            item.user.email === email &&
            item.password === data.password
    );

    if (!foundUser) {
        throw new Error(
            "Неправильна електронна пошта або пароль"
        );
    }

    const token = crypto.randomUUID();

    sessions.set(token, foundUser.user);

    return {
        token,
        expiresAt: new Date(
            Date.now() + 24 * 60 * 60 * 1000
        ).toISOString(),
        user: foundUser.user,
    };
}

//поточний отрим
export async function mockMe(
    token: string
): Promise<User> {

    await delay();

    const user = sessions.get(token);

    if (!user) {
        throw new Error("Сесію завершено");
    }

    return user;
}