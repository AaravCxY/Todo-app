import { useState, useEffect } from "react";

const categories = {
  work: { label: "Work", color: "#FF6B35" },
  personal: { label: "Personal", color: "#4ECDC4" },
  urgent: { label: "Urgent", color: "#FFE66D" },
};

export default function TodoApp() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [
      { id: 1, text: "Review quarterly report", done: false, category: "work" },
      { id: 2, text: "Buy groceries", done: false, category: "personal" },
      { id: 3, text: "Fix production bug", done: false, category: "urgent" },
    ];
  });
  const [input, setInput] = useState("");
  const [category, setCategory] = useState("personal");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (!input.trim()) return;
    setTodos([...todos, { id: Date.now(), text: input.trim(), done: false, category }]);
    setInput("");
  };

  const toggle = (id) => setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const remove = (id) => setTodos(todos.filter(t => t.id !== id));

  const filtered = todos.filter(t => {
    if (filter === "active") return !t.done;
    if (filter === "done") return t.done;
    return true;
  });

  const remaining = todos.filter(t => !t.done).length;

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0D0D0D",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'Georgia', serif",
      padding: "2rem",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=IBM+Plex+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .card { background: #141414; border: 1px solid #2a2a2a; border-radius: 4px; width: 100%; max-width: 520px; overflow: hidden; }
        .header { padding: 2.5rem 2rem 1.5rem; border-bottom: 1px solid #1e1e1e; }
        .title { font-family: 'Playfair Display', serif; font-size: 2.2rem; color: #F5F0E8; letter-spacing: -0.02em; line-height: 1; }
        .subtitle { font-family: 'IBM Plex Mono', monospace; font-size: 0.7rem; color: #555; margin-top: 0.5rem; text-transform: uppercase; letter-spacing: 0.1em; }
        .input-area { padding: 1.5rem 2rem; border-bottom: 1px solid #1e1e1e; display: flex; flex-direction: column; gap: 0.75rem; }
        .text-input { background: #0D0D0D; border: 1px solid #2a2a2a; color: #F5F0E8; padding: 0.75rem 1rem; font-family: 'IBM Plex Mono', monospace; font-size: 0.85rem; outline: none; border-radius: 2px; transition: border-color 0.2s; width: 100%; }
        .text-input:focus { border-color: #555; }
        .text-input::placeholder { color: #444; }
        .row { display: flex; gap: 0.5rem; }
        .cat-btn { padding: 0.4rem 0.8rem; font-family: 'IBM Plex Mono', monospace; font-size: 0.65rem; border: 1px solid #2a2a2a; background: transparent; color: #666; cursor: pointer; border-radius: 2px; text-transform: uppercase; letter-spacing: 0.05em; transition: all 0.15s; }
        .cat-btn.active { color: #0D0D0D; font-weight: 600; }
        .add-btn { margin-left: auto; padding: 0.4rem 1.2rem; font-family: 'IBM Plex Mono', monospace; font-size: 0.75rem; background: #F5F0E8; color: #0D0D0D; border: none; cursor: pointer; border-radius: 2px; font-weight: 600; letter-spacing: 0.05em; transition: opacity 0.15s; }
        .add-btn:hover { opacity: 0.85; }
        .filters { padding: 1rem 2rem; display: flex; gap: 1.5rem; border-bottom: 1px solid #1e1e1e; }
        .filter-btn { font-family: 'IBM Plex Mono', monospace; font-size: 0.7rem; background: none; border: none; color: #444; cursor: pointer; text-transform: uppercase; letter-spacing: 0.08em; padding: 0; transition: color 0.15s; }
        .filter-btn.active { color: #F5F0E8; }
        .todo-list { padding: 0.5rem 0; min-height: 200px; }
        .todo-item { display: flex; align-items: center; padding: 0.9rem 2rem; gap: 1rem; border-bottom: 1px solid #1a1a1a; transition: background 0.1s; cursor: pointer; }
        .todo-item:last-child { border-bottom: none; }
        .todo-item:hover { background: #181818; }
        .check { width: 18px; height: 18px; border-radius: 50%; border: 1.5px solid #333; flex-shrink: 0; display: flex; align-items: center; justify-content: center; transition: all 0.2s; }
        .check.done-check { border-color: #3a3a3a; background: #1e1e1e; }
        .checkmark { color: #555; font-size: 10px; }
        .dot { width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0; }
        .todo-text { flex: 1; font-family: 'IBM Plex Mono', monospace; font-size: 0.82rem; color: #C8C0B0; line-height: 1.4; transition: all 0.2s; }
        .todo-text.done-text { color: #3a3a3a; text-decoration: line-through; }
        .del-btn { background: none; border: none; color: #2a2a2a; cursor: pointer; font-size: 1rem; padding: 0 0.2rem; transition: color 0.15s; line-height: 1; }
        .del-btn:hover { color: #888; }
        .footer { padding: 1rem 2rem; border-top: 1px solid #1e1e1e; display: flex; justify-content: space-between; align-items: center; }
        .count { font-family: 'IBM Plex Mono', monospace; font-size: 0.65rem; color: #444; text-transform: uppercase; letter-spacing: 0.08em; }
        .empty { padding: 3rem 2rem; text-align: center; font-family: 'IBM Plex Mono', monospace; font-size: 0.75rem; color: #2a2a2a; text-transform: uppercase; letter-spacing: 0.1em; }
      `}</style>
      <div className="card">
        <div className="header">
          <div className="title">Tasks</div>
          <div className="subtitle">{remaining} remaining · {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</div>
        </div>

        <div className="input-area">
          <input
            className="text-input"
            placeholder="Add a new task..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && addTodo()}
          />
          <div className="row">
            {Object.entries(categories).map(([key, { label, color }]) => (
              <button
                key={key}
                className={`cat-btn${category === key ? " active" : ""}`}
                style={category === key ? { background: color, borderColor: color } : {}}
                onClick={() => setCategory(key)}
              >
                {label}
              </button>
            ))}
            <button className="add-btn" onClick={addTodo}>Add</button>
          </div>
        </div>

        <div className="filters">
          {["all", "active", "done"].map(f => (
            <button key={f} className={`filter-btn${filter === f ? " active" : ""}`} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>

        <div className="todo-list">
          {filtered.length === 0 ? (
            <div className="empty">Nothing here</div>
          ) : filtered.map(todo => (
            <div key={todo.id} className="todo-item" onClick={() => toggle(todo.id)}>
              <div className={`check${todo.done ? " done-check" : ""}`}>
                {todo.done && <span className="checkmark">✓</span>}
              </div>
              <div className="dot" style={{ background: categories[todo.category]?.color || "#555" }} />
              <span className={`todo-text${todo.done ? " done-text" : ""}`}>{todo.text}</span>
              <button className="del-btn" onClick={e => { e.stopPropagation(); remove(todo.id); }}>×</button>
            </div>
          ))}
        </div>

        <div className="footer">
          <span className="count">{todos.length} total tasks</span>
          <button
            style={{ background: "none", border: "none", fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.65rem", color: "#333", cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.08em" }}
            onClick={() => setTodos(todos.filter(t => !t.done))}
          >
            Clear done
          </button>
        </div>
      </div>
    </div>
  );
}
