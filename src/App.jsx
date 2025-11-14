import { useState, useEffect } from 'react'
import { Category } from './components/Category'
import './style.css'
import { BASE_URL } from './constants'

export function App() {
    const [app, setApp] = useState(localStorage.getItem('app_id'))
    const [categories, setCategories] = useState([])

    useEffect(() => {
        if (!app) {
            fetch(`${BASE_URL}/app/`, {
                "method": "POST",
            }).then(res => res.json())
            .then(data => {
                setApp(data.id)
                localStorage.setItem('app_id', data.id)
            })
            return;
        }
        fetch(`${BASE_URL}/app/${app}/categories`)
            .then(res => res.json())
            .then(data => setCategories(data))
    }, [app])

    function addCategory() {
        const name = prompt("Введите название категории")
        fetch(`${BASE_URL}/app/${app}/category`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name })
        }).then(res => res.json())
        .then(data => {
            setCategories([...categories, data])
        })
    }

    return (
        <div className="App">
            {categories.map(category => {
                return <Category key={category.id} category={category} />
            })}
            <div onClick={addCategory}>+</div>
        </div>
    )
}
