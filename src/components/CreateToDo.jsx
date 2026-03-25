import {useState} from 'react';

export default function CreateToDo(){
    const [title, setTitle] = useState();
    const [isDone, setIsDone] = useState();

    const handleSubmit = async (event) => {
        event.preventDefault();

        const newTodo = {
            title,
            isDone
        }

        await fetch("https://localhost:7197/Todos", {
            method: "POST",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(newTodo)
        });

    }

    return (
        <>
            <form onSubmit={handleSubmit}>
                <input type="text" onChange={(event) => setTitle(event.target.value)} required/>
                <input type="checkbox" onChange={(event) => setIsDone(event.target.checked)}/>

                <button type="submit">Create Todo</button>
            </form>
        </>
    )
}