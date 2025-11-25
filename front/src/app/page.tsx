
import ProductList from "../components/ProductList"
import './globals.css'


export default function Home() {
  return (
    <>
    <div className="min-h-screen w-screen flex flex-col">
      <div className="flex-1 flex justify-center items-center bg-[#CBD5E1]">
        <ProductList/>
      </div>
      </div>
  </>
  );
}