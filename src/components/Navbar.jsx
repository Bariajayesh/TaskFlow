import { CgProfile } from "react-icons/cg";
import { PiShoppingCartBold } from "react-icons/pi";
import './Nav.css'

const Navbar = ({ activePage }) => {
  const today = new Date().toLocaleDateString(undefined, {
    weekday: 'long', day: 'numeric', month: 'long'
  })

  return (
    <div className='navbar'>
      <div className='nav-rigth'>
        <h3>{activePage}</h3>
        <span className='nav-date'>{today}</span>
      </div>
      <div className='nav-left'>
        <button className='profile' title="Profile" aria-label="Profile">
          <CgProfile />
        </button>
        <button className='cart' title="Cart" aria-label="Cart">
          <PiShoppingCartBold />
        </button>
      </div>
    </div>
  )
}

export default Navbar
