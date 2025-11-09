import { useNavigate } from "react-router-dom"

const Home = () => {
  const navigateToProduts = useNavigate();
  const navigateToProfile = useNavigate();
  return (
    <div className="flex items-center justify-center h-[80vh]">
    <div className="text-center">
            <h1 className="text-5xl font-bold leading-[60px]">Welcome to MSK</h1>
      <p className="text-lg font-md mb-5 mt-5">A clean, professional React application with routing and shared state management.</p>
   <div className="flex text-white justify-center items-center gap-5">
     <button onClick={() => navigateToProduts('/products')} className="text-lg p-2 bg-black/70 rounded hover:bg-black/60 transition duration-500 cursor-pointer">View Products</button>
     <button onClick={() => navigateToProfile('/profile')} className="text-lg p-2 rounded bg-black/30 hover:bg-black/60 transition duration-500 cursor-pointer">Go to Profile</button>
   </div>
    </div>
    </div>
  )
}

export default Home
