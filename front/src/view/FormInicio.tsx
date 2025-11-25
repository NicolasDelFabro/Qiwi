'use client'
import { ILogin } from "@/interfaces/ILogin";
import React, { useEffect, useState } from "react";
import Link from "next/link"
import { login } from "@/helpers/auth.helpers";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import { UserContext } from "@/context/userContext";
import { useContext } from "react";


export const FormInicio = () => {

    const router = useRouter();

    const { user, setUser } = useContext(UserContext);
    const initialState: ILogin = {
        email: '',
        password: ''
    };

    const [dataUser, setDataUser] = useState<ILogin>(initialState);
    const [error, setError] = useState<ILogin>(initialState);

    const handlerChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setDataUser(prevState => ({
            ...prevState,
            [name]: value
        }));    
    };

    const handlerSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();


        try {

            const userData = await login(dataUser);

            if (!userData) throw new Error('Datos de usuario inválidos');
            
            setUser(userData);
            
            Swal.fire({
              position: "center",
              icon: "success",
              title: "Inicio de sesión exitoso",
              showConfirmButton: false,
              timer: 1500,
            }).then(() => {
              router.push('/products');
            });
            
        } catch (error: any) {
            Swal.fire({
                position: "center",
                icon: "error",
                title: "Usuario o contrasela incorrecta",
                showConfirmButton: true,
                timer: 1500,
            });
        }

    };

    useEffect(() => { }, [dataUser]);

    return (
        <div className="bg-[#89A8B2] h-screen flex flex-col justify-center items-center">
            <div className="bg-[#B3C8CF] p-8 sm:p-10 rounded-lg max-w-sm w-full">
                <h1 className="text-center text-2xl sm:text-3xl text-blue-950 mb-4">SIGN IN</h1>
                <form onSubmit={handlerSubmit} className="flex flex-col space-y-4">
                    <div>
                        <label htmlFor="email" className="text-black">Email:</label>
                        <input
                            type="text"
                            id="email"
                            name="email"
                            value={dataUser.email}
                            placeholder="ejemplo@gmail.com"
                            autoComplete="off"
                            onChange={handlerChange}
                            className="w-full rounded-md bg-slate-50 p-2"
                        />
                        <span className="text-red-500 text-sm">{error.email}</span>
                    </div>
                    <div>
                        <label htmlFor="password" className="text-black">Password:</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={dataUser.password}
                            placeholder="Password"
                            autoComplete="off"
                            onChange={handlerChange}
                            className="w-full rounded-md bg-slate-50 p-2"
                        />
                        <span className="text-red-500 text-sm">{error.password}</span>
                    </div>
                    <button type="submit" className="bg-blue-950 text-slate-200ñ px-4 py-2 rounded-lg transition-colors duration-300 hover:bg-blue-900 hover:text-white w-full">Sign in</button>
                </form>
                <div className="text-center p-4">
                    <p className="text-black">No tienes una cuenta?</p>
                    <Link href="/register">
                        <p className="text-blue-700 underline hover:text-blue-800">Registrate aqui</p>
                    </Link>
                </div>
            </div>
        </div>
    );
};
