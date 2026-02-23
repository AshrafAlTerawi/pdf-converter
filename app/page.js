// Components
import HomePage from "./components/home/homePage";
// Context
import { ImagesProvider } from "./context/Images.Context.js";
// React hot toast
import { Toaster } from "react-hot-toast";

export default function Home() {
  return (
    <>
      <ImagesProvider>
        <HomePage />
        <Toaster position="top-center" reverseOrder={false} />
      </ImagesProvider>
    </>
  );
}
