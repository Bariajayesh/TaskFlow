/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from 'react'

const TaskContext = createContext(null)
const STORAGE_KEY = 'taskflow-tasks'

// Sample dates are relative to today so the demo data always looks sensible
const daysFromNow = (n) => {
    const d = new Date()
    d.setDate(d.getDate() + n)
    return d.toISOString().slice(0, 10)
}

const sampleTasks = () => [
    { id: 1, title: "Complete React Project", description: "Build TaskFlow dashboard using React", priority: "High", status: "In Progress", dueDate: daysFromNow(2) },
    { id: 2, title: "Learn Node.js", description: "Practice Express and REST APIs", priority: "Medium", status: "Pending", dueDate: daysFromNow(5) },
    { id: 3, title: "Update Portfolio", description: "Add new projects to personal portfolio", priority: "Low", status: "Completed", dueDate: daysFromNow(-1) },
    { id: 4, title: "Read Documentation", description: "Go through the React hooks documentation", priority: "Low", status: "Pending", dueDate: daysFromNow(8) },
]

const loadTasks = () => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY)
        if (saved) return JSON.parse(saved)
    } catch {
        // storage unavailable - fall back to sample data
    }
    return sampleTasks()
}

export const TaskProvider = ({ children }) => {
    const [allTasks, setAllTasks] = useState(loadTasks)
    const [search, setSearch] = useState("")

    // Keep tasks after a page refresh
    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(allTasks))
        } catch {
            // ignore
        }
    }, [allTasks])

    const addTask = (task) =>
        setAllTasks((prev) => [{ ...task, id: crypto.randomUUID() }, ...prev])

    const updateTask = (id, changes) =>
        setAllTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...changes } : t)))

    const deleteTask = (id) =>
        setAllTasks((prev) => prev.filter((t) => t.id !== id))

    return (
        <TaskContext.Provider value={{ allTasks, addTask, updateTask, deleteTask, search, setSearch }}>
            {children}
        </TaskContext.Provider>
    )
}

export const useTasks = () => useContext(TaskContext)
