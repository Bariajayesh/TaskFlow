import { FaHome } from "react-icons/fa";
import { LuSearch } from "react-icons/lu";
import { FaTasks } from "react-icons/fa";
import { MdMessage } from "react-icons/md";
import { SlCalender } from "react-icons/sl";
import { useTasks } from '../context/TaskContext';
import './Sidebar.css';

const links = [
  { page: "Dashboard", label: "Dashboard", icon: <FaHome /> },
  { page: "MyTask", label: "My Tasks", icon: <FaTasks /> },
  { page: "Messages", label: "Messages", icon: <MdMessage /> },
  { page: "Calender", label: "Calendar", icon: <SlCalender /> },
]

const Sidebar = ({ activePage, setActivePage }) => {
  const { search, setSearch } = useTasks()

  return (
    <div className='sidebar'>
      <div className='logo'><h1>Task<span>Flow</span></h1></div>

      <div className="search-box">
        <LuSearch className="search-icon" />
        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value)
            setActivePage("MyTask")
          }}
        />
      </div>

      <nav className='links'>
        {links.map((item) => (
          <a
            key={item.page}
            href={`#${item.page}`}
            className={activePage === item.page ? "active" : ""}
            aria-current={activePage === item.page ? "page" : undefined}
            onClick={(e) => {
              e.preventDefault()
              setActivePage(item.page)
            }}
          >
            {item.icon}{item.label}
          </a>
        ))}
      </nav>
    </div>
  )
}

export default Sidebar
