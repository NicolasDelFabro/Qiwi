export default function Footer() {
    return (
        <div className="mt-auto bg-[#001F3F] py-6 w-full text-slate-200">
            <div className="flex justify-between items-center mx-3 xl: flex justify-around">

                <div className="flex flex-col items-center sm:items-start">
                    <p className="font-semibold">Instagram:</p>
                    <a href="https://www.instagram.com/Qiwi" className="hover:underline" aria-label="Ir al Instagram de Qiwi">@Qiwi</a>
                </div>

                <div className="flex flex-col items-center sm:items-start">
                    <p className="font-semibold">Email:</p>
                    <a href="mailto:qiwiSA@gmail.com" className="hover:underline" aria-label="Enviar un correo a Qiwi">qiwiSA@gmail.com</a>
                </div>

                <div className="flex flex-col items-center sm:items-start">
                    <p className="font-semibold">Teléfono:</p>
                    <a href="tel:+41297348" className="hover:underline" aria-label="Llamar a Qiwi">41297348</a>
                </div>
            </div>
        </div>
    );
}
