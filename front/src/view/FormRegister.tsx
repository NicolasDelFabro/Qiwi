'use client'
import { register } from "../helpers/auth.helpers"
import { IRegister } from "../interfaces/IRegister";
import React, { useState } from "react"
import Link from "next/link"
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";


export const FormRegister = () => {

    const router = useRouter();

    const initialState: IRegister = {
        name: '',
        email: '',
        password: '',
        address: '',
        phone: ''
    }

    const [dataUser, setDataUser] = useState<IRegister>(initialState);
    const [error, setError] = useState<{ [key in keyof IRegister]?: string }>({});

    const validatePassword = (password: string): string | null => {
        if (password.length < 6) {
            return "La contraseña debe tener al menos 6 caracteres.";
        }
        return null;
    };

    const handlerChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setDataUser({
            ...dataUser,
            [name]: value,
        });

        if (name === "password") {
            const errorMsg = validatePassword(value);
            setError((prev) => ({
                ...prev,
                password: errorMsg || "",
            }));
        }
    };

    const handlerSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const passwordError = validatePassword(dataUser.password);
        if (passwordError) {
            setError((prev) => ({
                ...prev,
                password: passwordError,
            }));
            Swal.fire({
                position: "center",
                icon: "error",
                title: "Todos los campos son obligatorios",
                showConfirmButton: true,
            });
            return;
        }

       try {
        await register(dataUser);

        Swal.fire({
            position: "center",
            icon: "success",
            title: "Cuenta registrada con éxito",
            showConfirmButton: false,
            timer: 1500,
        });

        setDataUser(initialState);
        setError({});

        router.push('/login');

       } catch (error: any) {
        Swal.fire({
            position: "center",
            icon: "error",
            title: error.message || "Error al iniciar sesión",
            showConfirmButton: true,
            timer: 1500,
        });
       }
    };

    return (
        <div className="h-screen flex items-center justify-center bg-[#89A8B2]">
            <div className="bg-[#B3C8CF] p-6 sm:p-8 rounded-lg max-w-sm w-full">
                <h3 className="text-center text-xl sm:text-2xl text-blue-950 font-semibold">Registrarse</h3>
                <form onSubmit={handlerSubmit} className="flex flex-col mt-4">
                    <div className="mb-4">
                        <label className="block text-black">Nombre:</label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            placeholder="Nombre"
                            autoComplete="off"
                            onChange={handlerChange}
                            className="w-full p-2 rounded-md bg-slate-50"
                        />
                        {error.name && <p className="text-red-500 text-sm">{error.name}</p>}
                    </div>

                    <div className="mb-4">
                        <label className="block text-black">Email:</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="Email"
                            autoComplete="off"
                            onChange={handlerChange}
                            className="w-full p-2 rounded-md bg-slate-50"
                        />
                        {error.email && <p className="text-red-500 text-sm">{error.email}</p>}
                    </div>

                    <div className="mb-4">
                        <label className="block text-black">Contraseña:</label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            placeholder="Contraseña"
                            autoComplete="off"
                            onChange={handlerChange}
                            className="w-full p-2 rounded-md bg-slate-50"
                        />
                        {error.password && <p className="text-red-500 text-sm">{error.password}</p>}
                    </div>

                    <div className="mb-4">
                        <label className="block text-black">Dirección:</label>
                        <input
                            id="address"
                            name="address"
                            type="text"
                            placeholder="Dirección"
                            autoComplete="off"
                            onChange={handlerChange}
                            className="w-full p-2 rounded-md bg-slate-50"
                        />
                        {error.address && <p className="text-red-500 text-sm">{error.address}</p>}
                    </div>

                    <div className="mb-6">
                        <label className="block text-black">Teléfono:</label>
                        <input
                            id="phone"
                            name="phone"
                            type="text"
                            placeholder="Teléfono"
                            autoComplete="off"
                            onChange={handlerChange}
                            className="w-full p-2 rounded-md bg-slate-50"
                        />
                        {error.phone && <p className="text-red-500 text-sm">{error.phone}</p>}
                    </div>

                    <button className="w-full bg-blue-950 text-slate-200 py-2 rounded-lg hover:bg-blue-900 transition-all duration-200">
                        Enviar
                    </button>
                </form>

                <div className="text-center mt-4">
                    <p className="text-black">¿Ya tienes una cuenta?</p>
                    <Link href="/login">
                        <p className="text-blue-700 underline hover:text-blue-800">Inicia sesión aquí</p>
                    </Link>
                </div>
            </div>
        </div>
    );

};
