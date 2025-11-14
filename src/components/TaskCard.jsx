import { useState } from "react";
import { BASE_URL } from "../constants";

export function TaskCard({ task }) {
    const [context_menu_active, setContextMenuActive] = useState(false)

    function deleteTask() {
        fetch(`${BASE_URL}/task/${task.id}`, {
            method: 'DELETE'
        }).then(() => {
            window.location.reload()
        })
    }

    function editTask() {
        const name = prompt("Введите название задачи")
        fetch(`${BASE_URL}/task/${task.id}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name })
        }).then(() => {
            window.location.reload()
        })
    }

    function ContextMenuClose(e) {
        if (e.target === e.currentTarget) {
            setContextMenuActive(false)
        }
    }

    function ContextMenuOpen(e) {
        e.preventDefault()
        setContextMenuActive(true)
        document.body.style.setProperty("--cursor-x", `${e.clientX}px`)
        document.body.style.setProperty("--cursor-y", `${e.clientY}px`)
    }

    return <div
        onContextMenu={ContextMenuOpen}
        className="task-card">
        {task.name}
        {context_menu_active ? 
            <div onClick={ContextMenuClose} className="task-card-context-menu">
                <button
                    onClick={deleteTask}
                >Delete</button>
                <button
                    onClick={editTask}
                >Edit</button>
            </div>
        : null
        }
    </div>
}
