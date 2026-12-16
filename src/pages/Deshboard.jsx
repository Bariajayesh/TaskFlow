import { FaTasks, FaCheckCircle, FaSpinner, FaExclamationCircle } from "react-icons/fa";
import StatCard from '../components/StatCard'
import { useTasks } from '../context/TaskContext'

const Deshboard = ({ setActivePage }) => {
    const { allTasks } = useTasks()

    const today = new Date().toISOString().slice(0, 10)
    const total = allTasks.length
    const completed = allTasks.filter((t) => t.status === "Completed").length
    const inProgress = allTasks.filter((t) => t.status === "In Progress").length
    const overdue = allTasks.filter((t) => t.dueDate && t.dueDate < today && t.status !== "Completed").length
    const percent = total ? Math.round((completed / total) * 100) : 0

    // Upcoming = not completed, soonest due date first
    const upcoming = allTasks
        .filter((t) => t.status !== "Completed")
        .sort((a, b) => (a.dueDate || "9999").localeCompare(b.dueDate || "9999"))
        .slice(0, 5)

    return (
        <div className='dashboard'>

            <div className='dash-welcome'>
                <h2>Welcome back 👋</h2>
                <p>Here's what's happening with your tasks today.</p>
            </div>

            <div className='stats-grid'>
                <StatCard label="Total Tasks" value={total} icon={<FaTasks />} color="blue" />
                <StatCard label="In Progress" value={inProgress} icon={<FaSpinner />} color="amber" />
                <StatCard label="Completed" value={completed} icon={<FaCheckCircle />} color="green" />
                <StatCard label="Overdue" value={overdue} icon={<FaExclamationCircle />} color="red" />
            </div>

            <div className='dash-panels'>

                <div className='panel'>
                    <h3>Overall Progress</h3>
                    <div className='progress-bar'>
                        <div className='progress-fill' style={{ width: `${percent}%` }}></div>
                    </div>
                    <p className='progress-text'>{percent}% of tasks completed</p>
                </div>

                <div className='panel'>
                    <div className='panel-head'>
                        <h3>Upcoming Tasks</h3>
                        <button className='link-btn' onClick={() => setActivePage("MyTask")}>View all →</button>
                    </div>

                    {upcoming.length === 0 && <p className='muted'>🎉 Nothing pending. You're all caught up!</p>}

                    <ul className='upcoming-list'>
                        {upcoming.map((t) => (
                            <li key={t.id}>
                                <div>
                                    <strong>{t.title}</strong>
                                    <span>{t.dueDate || "No due date"}</span>
                                </div>
                                <span className={`priority ${t.priority?.toLowerCase()}`}>{t.priority}</span>
                            </li>
                        ))}
                    </ul>
                </div>

            </div>

        </div>
    )
}

export default Deshboard
