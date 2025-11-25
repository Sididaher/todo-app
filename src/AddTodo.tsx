import { useState } from 'react';

interface AddTodoProps {
    addTodo: (text: string) => void;
}

function AddTodo({ addTodo }: AddTodoProps) {
    const [text, setText] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!text.trim()) return;
        addTodo(text.trim());
        setText("");
    };

    return (
        <form onSubmit={handleSubmit} className="add-todo-form">
            <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="أضف مهمة جديدة..."
                className="add-todo-input"
            />
            <button type="submit" className="add-todo-btn">إضافة</button>
        </form>
    );
}

export default AddTodo;
