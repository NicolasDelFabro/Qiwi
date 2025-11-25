import { IRegister } from "@/interfaces/IRegister";
import { ILogin } from "@/interfaces/ILogin"

const API = process.env.NEXT_PUBLIC_URL_API;


export async function register(userData: IRegister) {
    try {
        const response = await fetch(`${API}/users/register`, {
            method: "POST",
            body: JSON.stringify(userData),
            headers: {
                "Content-type" : "application/json"
            },
        })

        if(response.ok) {
            return response.json();
        } else {
            console.error(`Error: ${response.status} - ${response.statusText}`);
            throw new Error("Este usuario ya esta ocupado");
        }
    } catch (error: any) {
        throw new Error(error);
    }
}

export async function login(userData: ILogin) {
    try {
        const response = await fetch(`${API}/users/login`, {
            method: "POST",
            headers: {
                "Content-type": "application/json",
            },
            body: JSON.stringify(userData),
        });

        if(response.ok){
            const { user,token, login } = await response.json();
            localStorage.setItem('token', token);
            localStorage.setItem('login', login);
            return user;
        } else {
            const errorData = await response.json();
            throw new Error(errorData.menssage || 'Se produjo un error')
        } 
    } catch(error: any) {
        throw new Error(error.menssage || "Ocurrio un problema");
    }
}