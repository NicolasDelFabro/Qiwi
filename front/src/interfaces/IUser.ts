export interface User {
    login: boolean,
    user: IUser,
    token: string,
    email: string,
    name: string,
}

export interface IUser {
    id: number,
    name: string,
    email: string,
    address: string,
    phone: string,
    role: string,
    orders: string[],
}