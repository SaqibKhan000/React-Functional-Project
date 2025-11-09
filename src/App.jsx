import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./Components/Home"
import Nav from "./Components/Nav"
import Products from "./Components/Products"
import Profile from "./Components/Profile"

const App = () => {
  return (
      <BrowserRouter>
    <div className="h-screen">

      <Nav />
       <Routes>
       <Route path="/" element={<Home />} />
       <Route path="/products" element={<Products />} />
       <Route path="/profile" element={<Profile />} />
       </Routes>


    </div>
      </BrowserRouter>
  )
}

export default App
