import { useState } from 'react'
import "./Mytask.css"
import TaskCard from '../components/TaskCard';
import AddTaskModel from '../components/AddTaskModel';
import { useTasks } from '../context/TaskContext';

const filters = ["All", "Pending", "In Progress", "Completed"]

const MyTask = () => {

    const { allTasks, addTask, updateTask, deleteTask, search, setSearch } = useTasks()

    const [showForm, setShowForm] = useState(false)
    const [editing, setEditing] = useState(null)
    const [filter, setFilter] = useState("All")
    const [message, setMessage] = useState("")

    const showToast = (text) => {
        setMessage(text)
        setTimeout(() => setMessage(""), 2000)
    }

    const closeForm = () => {
        setShowForm(false)
        setEditing(null)
    }

    const handleSave = (data) => {
        if (editing) {
            updateTask(editing.id, data)
            showToast("Task updated ✅")
        } else {
            addTask(data)
            showToast("Successfully added ✅")
        }
        closeForm()
    }

    const handleDelete = (task) => {
        if (window.confirm(`Delete "${task.title}"?`)) {
            deleteTask(task.id)
            showToast("Task deleted 🗑️")
        }
    }

    const visibleTasks = allTasks.filter((t) =>
        (filter === "All" || t.status === filter) &&
        (t.title + " " + t.description).toLowerCase().includes(search.trim().toLowerCase())
    )

    return (
        <div className="my-tasks">
            <div className="tasks-header">
                <div>
                    <h2>My Tasks</h2>
                    <p>Manage and track your daily tasks</p>
                </div>
                <button className='btn-primary' onClick={() => setShowForm(true)}>+ Add New Task</button>
            </div>

            <div className='toolbar'>
                <div className='filter-tabs'>
                    {filters.map((f) => (
                        <button
                            key={f}
                            className={filter === f ? "active" : ""}
                            onClick={() => setFilter(f)}
                        >
                            {f}
                            <span>{f === "All" ? allTasks.length : allTasks.filter((t) => t.status === f).length}</span>
                        </button>
                    ))}
                </div>

                {search && (
                    <button className='clear-search' onClick={() => setSearch("")}>
                        Search: "{search}" ✕
                    </button>
                )}
            </div>

            {message && (
                <div className="toast" role="status">
                    <p>{message}</p>
                </div>
            )}

            {(showForm || editing) && (
                <AddTaskModel task={editing} onSave={handleSave} onClose={closeForm} />
            )}

            <div className="tasks-container">

                {visibleTasks.map((task) => (
                    <TaskCard
                        key={task.id}
                        task={task}
                        onEdit={setEditing}
                        onDelete={handleDelete}
                    />
                ))}

                {visibleTasks.length === 0 && (
                    <div className="empty-state">
                        <p>📭</p>
                        <h3>No tasks found</h3>
                        <span>{allTasks.length === 0 ? "Add your first task to get started." : "Try another filter or search."}</span>
                    </div>
                )}

            </div>

        </div>
    );

}

export default MyTask
