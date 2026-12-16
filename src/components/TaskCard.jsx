import edit from "../assets/edit.png";
import remove from "../assets/delete.png";

const formatDate = (iso) =>
    iso ? new Date(iso + "T00:00:00").toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) : "No due date"

const TaskCard = ({ task, onEdit, onDelete }) => {
    const today = new Date().toISOString().slice(0, 10)
    const overdue = task.dueDate && task.dueDate < today && task.status !== "Completed"

    return (
        <div className={`task-card ${task.status === "Completed" ? "done" : ""}`}>

            <div className="task-top">
                <span className={`priority ${task.priority?.toLowerCase()}`}>
                    {task.priority}
                </span>

                <span className={`status ${task.status?.toLowerCase().replace(" ", "-")}`}>
                    {task.status}
                </span>
            </div>

            <h3>{task.title}</h3>

            <p className="task-description">
                {task.description || "No description"}
            </p>

            <div className="task-footer">
                <span className={overdue ? "overdue" : ""}>
                    📅 {formatDate(task.dueDate)}{overdue && " · Overdue"}
                </span>

                <div className="right-side">
                    <button className="edit" title="Edit Task" aria-label="Edit task" onClick={() => onEdit(task)}>
                        <img src={edit} alt="" />
                    </button>

                    <button className="remove" title="Delete Task" aria-label="Delete task" onClick={() => onDelete(task)}>
                        <img src={remove} alt="" />
                    </button>
                </div>
            </div>

        </div>
    )
}

export default TaskCard
