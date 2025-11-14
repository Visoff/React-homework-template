import { useState } from "react";

export function TaskCard({ task, category_name, setTasks }) {
    const [hovered, setHovered] = useState(false)

    function deleteTask() {
        setTasks(p => {return {
            ...p,
            [category_name]: p[category_name].filter(t => t.id !== task.id)
        }})
    }

    function editTask() {
        setTasks(p => {
            return {
                ...p,
                [category_name]: p[category_name].map(t => {
                    if (t.id === task.id) {
                        return {
                            ...t,
                            name: prompt("Введите новое название задачи")
                        }
                    }
                    return t
                })
            }
        })
    }

    return <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="task-card">
        {task.name}
        {hovered ? 
            <>
                <button
                    className="task-card-action"
                    onClick={deleteTask}
                >🗑️</button>
                <button
                    className="task-card-action"
                    onClick={editTask}
                >✏️</button>
            </>
        : null
        }
    </div>
}
