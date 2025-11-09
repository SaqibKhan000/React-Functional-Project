import { NavLink } from 'react-router-dom'

const Nav = () => {
  return (
    <div>
        <nav className='flex bg-gray-200 justify-between items-center p-3'>
            <NavLink to='/' className="text-3xl font-bold ms-10">MSK</NavLink>
            <ul className='flex items-center justify-center gap-10 me-10 text-lg'>
                <li><NavLink to="/"
                  className={({isActive}) => {
                    return isActive ? "bg-gray-300 p-2 rounded-lg" : "bg-transparent p-0";
                  }}
                >Home</NavLink></li>
                <li><NavLink to="/products"
                 className={({isActive}) => {
                    return isActive ? "bg-gray-300 p-2 rounded-lg" : "bg-transparent p-0";
                  }}
                >Products</NavLink></li>
                <li><NavLink to="/profile"
                 className={({isActive}) => {
                    return isActive ? "bg-gray-300 p-2 rounded-lg" : "bg-transparent p-0";
                  }}
                >Profile</NavLink></li>
            </ul>
        </nav>
    </div>
  )
}

export default Nav
