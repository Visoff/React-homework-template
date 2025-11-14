import { useState, useEffect } from 'react'
import { TaskCard } from './TaskCard'
import { BASE_URL } from '../constants'

export function Category({ category }) {
    const [tasks, setTasks] = useState([])
    const [context_menu_active, setContextMenuActive] = useState(false)

    useEffect(() => {
        fetch(`${BASE_URL}/category/${category.id}/tasks`)
            .then(res => res.json())
            .then(data => setTasks(data))
    }, [category])

    function addTask() {
        const name = prompt("Введите название задачи")
        fetch(`${BASE_URL}/category/${category.id}/task`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name })
        })
            .then(res => res.json())
            .then(data => {
                setTasks([...tasks, data])
            })
    }

    function editCategory() {
        const name = prompt("Введите название категории")
        fetch(`${BASE_URL}/category/${category.id}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name })
        }).then(() => {
            window.location.reload()
        })
    }

    function deleteCategory() {
        fetch(`${BASE_URL}/category/${category.id}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            }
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


    return <div key={category.name} className="category">
        <span className="category-header" onContextMenu={ContextMenuOpen}>{category.name}</span>
        {tasks.map(task => {
            return <TaskCard key={task.id} task={task} />
        })}
        <div onClick={() => {
            addTask()
        }}>+</div>
        {context_menu_active ? 
            <div onClick={ContextMenuClose} className="category-header-context-menu">
                <button
                    onClick={deleteCategory}
                >Delete</button>
                <button
                    onClick={editCategory}
                >Edit</button>
            </div>
        : null
        }
    </div>
}
