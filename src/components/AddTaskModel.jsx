import { useEffect, useState } from 'react'

// Used for both adding a new task and editing an existing one
const AddTaskModel = ({ task, onSave, onClose }) => {
    const [title, setTitle] = useState(task?.title ?? "")
    const [des, setDes] = useState(task?.description ?? "")
    const [priority, setPriority] = useState(task?.priority ?? "Medium")
    const [progress, setProgress] = useState(task?.status ?? "Pending")
    const [date, setDate] = useState(task?.dueDate ?? new Date().toISOString().slice(0, 10))
    const [error, setError] = useState("")

    // Close with the Escape key
    useEffect(() => {
        const onKey = (e) => e.key === "Escape" && onClose()
        window.addEventListener("keydown", onKey)
        return () => window.removeEventListener("keydown", onKey)
    }, [onClose])

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!title.trim()) {
            setError("Please enter a task title")
            return
        }
        onSave({
            title: title.trim(),
            description: des.trim(),
            priority,
            status: progress,
            dueDate: date,
        })
    }

    return (
        <div className='overlay' onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
            <form className="task-form" onSubmit={handleSubmit} role="dialog" aria-modal="true" aria-label={task ? "Edit task" : "Add new task"}>

                <div className='heading'>
                    <h2>{task ? "Edit Task" : "Add New Task"}</h2>
                </div>

                <div className='inputs'>
                    <label className='field'>
                        <span>Title</span>
                        <input
                            type="text"
                            placeholder="Task Title"
                            value={title}
                            autoFocus
                            onChange={(e) => { setTitle(e.target.value); setError("") }}
                        />
                        {error && <small className='error'>{error}</small>}
                    </label>

                    <div className='field'>
                        <span>Priority</span>
                        <div className='priority-radio'>
                            {["High", "Medium", "Low"].map((p) => (
                                <label key={p} className={`radio-pill ${priority === p ? "selected" : ""}`}>
                                    <input
                                        type="radio"
                                        name="priority"
                                        value={p}
                                        checked={priority === p}
                                        onChange={(e) => setPriority(e.target.value)}
                                    />
                                    {p}
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className='row'>
                        <label className='field'>
                            <span>Status</span>
                            <select value={progress} onChange={(e) => setProgress(e.target.value)}>
                                <option value="Pending">Pending</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Completed">Completed</option>
                            </select>
                        </label>

                        <label className='field'>
                            <span>Due date</span>
                            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
                        </label>
                    </div>

                    <label className='field'>
                        <span>Description</span>
                        <textarea
                            placeholder="Task Description"
                            rows={3}
                            value={des}
                            onChange={(e) => setDes(e.target.value)}
                        ></textarea>
                    </label>
                </div>

                <div className='buttons'>
                    <button type="button" className='btn-secondary' onClick={onClose}>Close</button>
                    <button type="submit" className='btn-primary'>{task ? "Update Task" : "Save Task"}</button>
                </div>
            </form>
        </div>
    )
}

export default AddTaskModel
