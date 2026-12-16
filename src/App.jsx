import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import MyTask from './pages/MyTask'
import Deshboard from './pages/Deshboard'

const titles = {
  Dashboard: "Dashboard",
  MyTask: "My Tasks",
  Messages: "Messages",
  Calender: "Calendar",
}

function App() {

  const [activePage, setActivePage] = useState("Dashboard")

  return (
    <div className="main-container">

      <Sidebar activePage={activePage} setActivePage={setActivePage} />

      <div className="right-container">

        <Navbar activePage={titles[activePage]} />

        <div className="page-content">

          {activePage === "Dashboard" && <Deshboard setActivePage={setActivePage} />}

          {activePage === "MyTask" && <MyTask setActivePage={setActivePage} />}

          {(activePage === "Messages" || activePage === "Calender") && (
            <div className="coming-soon">
              <h2>{titles[activePage]}</h2>
              <p>This page is coming soon.</p>
            </div>
          )}

        </div>

      </div>

    </div>
  )
}

export default App
