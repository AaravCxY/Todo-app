import { useState, useEffect } from "react";
import { initializeApp } from "firebase/app";
import { getFirestore, collection, onSnapshot, addDoc, updateDoc, deleteDoc, doc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCO5PFVgAmcE-F8sfgG2xfk01SqKsljOdY",
  authDomain: "to-do-app-bb596.firebaseapp.com",
  projectId: "to-do-app-bb596",
  storageBucket: "to-do-app-bb596.firebasestorage.app",
  messagingSenderId: "559982163706",
  appId: "1:559982163706:web:c425131ee21de873debb43"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const todosRef = collection(db, "todos");

const categories = {
  work: { label: "Work", color: "#FF6B35" },
  personal: { label: "Personal", color: "#4ECDC4" },
  urgent: { label: "Urgent", color: "#FFE66D" },
};

export default function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [category, setCategory] = useState("personal");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(todosRef, (snapshot) => {
      const data = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
      setTodos(data);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const addTodo = async () => {
    if (!input.trim()) return;
    await addDoc(todosRef, { text: input.trim(), done: false, category, createdAt: Date.now() });
    setInput("");
  };

  const toggle = async (todo) => {
    await updateDoc(doc(db, "todos", todo.id), { done: !todo.done });
  };

  const remove = async (id) => {
    await deleteDoc(doc(db, "todos", id));
  };

  const clearDone = async () => {
    const done = todos.filter(t => t.done);
    await Promise.all(done.map(t => deleteDoc(doc(db, "todos", t.id))));
  };

  const filtered = todos.filter(t => {
    if (filter === "active") return !t.done;
    if (filter === "done") return t.done;
    return true;
  }).sort((a, b) => a.createdAt - b.createdAt);

  const remaining = todos.filter(t => !t.done).length;

  return (
    <div style={{
      minHeight: "100dvh",
      background: "#0D0D0D",
      display: "flex",
      alignItems: "flex-start",
      justifyContent: "center",
      fontFamily: "'Georgia', serif",
      padding: "1rem",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=IBM+Plex+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { -webkit-text-size-adjust: 100%; }
        .card { background: #141414; border: 1px solid #2a2a2a; border-radius: 4px; width: 100%; max-width: 520px; overflow: hidden; margin: 0 auto; }
        .header { padding: clamp(1.5rem, 5vw, 2.5rem) clamp(1rem, 4vw, 2rem) clamp(1rem, 3vw, 1.5rem); border-bottom: 1px solid #1e1e1e; }
        .title { font-family: 'Playfair Display', serif; font-size: clamp(1.6rem, 6vw, 2.2rem); color: #F5F0E8; letter-spacing: -0.02em; line-height: 1; }
        .subtitle { font-family: 'IBM Plex Mono', monospace; font-size: clamp(0.6rem, 2vw, 0.7rem); color: #555; margin-top: 0.5rem; text-transform: uppercase; letter-spacing: 0.1em; }
        .input-area { padding: clamp(1rem, 4vw, 1.5rem) clamp(1rem, 4vw, 2rem); border-bottom: 1px solid #1e1e1e; display: flex; flex-direction: column; gap: 0.75rem; }
        .text-input { background: #0D0D0D; border: 1px solid #2a2a2a; color: #F5F0E8; padding: 0.75rem 1rem; font-family: 'IBM Plex Mono', monospace; font-size: clamp(0.8rem, 3vw, 0.85rem); outline: none; border-radius: 2px; transition: border-color 0.2s; width: 100%; -webkit-appearance: none; }
        .text-input:focus { border-color: #555; }
        .text-input::placeholder { color: #444; }
        .row { display: flex; gap: 0.5rem; flex-wrap: wrap; align-items: center; }
        .cat-btn { padding: clamp(0.35rem, 1.5vw, 0.4rem) clamp(0.6rem, 2vw, 0.8rem); font-family: 'IBM Plex Mono', monospace; font-size: clamp(0.6rem, 2vw, 0.65rem); border: 1px solid #2a2a2a; background: transparent; color: #666; cursor: pointer; border-radius: 2px; text-transform: uppercase; letter-spacing: 0.05em; transition: all 0.15s; white-space: nowrap; -webkit-tap-highlight-color: transparent; }
        .cat-btn.active { color: #0D0D0D; font-weight: 600; }
        .add-btn { margin-left: auto; padding: clamp(0.35rem, 1.5vw, 0.4rem) clamp(1rem, 3vw, 1.2rem); font-family: 'IBM Plex Mono', monospace; font-size: clamp(0.7rem, 2.5vw, 0.75rem); background: #F5F0E8; color: #0D0D0D; border: none; cursor: pointer; border-radius: 2px; font-weight: 600; letter-spacing: 0.05em; transition: opacity 0.15s; white-space: nowrap; -webkit-tap-highlight-color: transparent; }
        .add-btn:hover { opacity: 0.85; }
        .filters { padding: clamp(0.75rem, 3vw, 1rem) clamp(1rem, 4vw, 2rem); display: flex; gap: clamp(1rem, 4vw, 1.5rem); border-bottom: 1px solid #1e1e1e; }
        .filter-btn { font-family: 'IBM Plex Mono', monospace; font-size: clamp(0.65rem, 2vw, 0.7rem); background: none; border: none; color: #444; cursor: pointer; text-transform: uppercase; letter-spacing: 0.08em; padding: 0; transition: color 0.15s; -webkit-tap-highlight-color: transparent; }
        .filter-btn.active { color: #F5F0E8; }
        .todo-list { padding: 0.5rem 0; min-height: 150px; }
        .todo-item { display: flex; align-items: center; padding: clamp(0.75rem, 3vw, 0.9rem) clamp(1rem, 4vw, 2rem); gap: clamp(0.6rem, 2.5vw, 1rem); border-bottom: 1px solid #1a1a1a; transition: background 0.1s; cursor: pointer; -webkit-tap-highlight-color: transparent; }
        .todo-item:last-child { border-bottom: none; }
        .todo-item:hover { background: #181818; }
        .check { width: clamp(16px, 4vw, 18px); height: clamp(16px, 4vw, 18px); border-radius: 50%; border: 1.5px solid #333; flex-shrink: 0; display: flex; align-items: center; justify-content: center; transition: all 0.2s; }
        .check.done-check { border-color: #3a3a3a; background: #1e1e1e; }
        .checkmark { color: #555; font-size: 10px; }
        .dot { width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0; }
        .todo-text { flex: 1; font-family: 'IBM Plex Mono', monospace; font-size: clamp(0.75rem, 2.5vw, 0.82rem); color: #C8C0B0; line-height: 1.4; transition: all 0.2s; word-break: break-word; }
        .todo-text.done-text { color: #3a3a3a; text-decoration: line-through; }
        .del-btn { background: none; border: none; color: #2a2a2a; cursor: pointer; font-size: clamp(1rem, 4vw, 1.1rem); padding: 0.2rem 0.3rem; transition: color 0.15s; line-height: 1; flex-shrink: 0; -webkit-tap-highlight-color: transparent; }
        .del-btn:hover { color: #888; }
        .footer { padding: clamp(0.75rem, 3vw, 1rem) clamp(1rem, 4vw, 2rem); border-top: 1px solid #1e1e1e; display: flex; justify-content: space-between; align-items: center; gap: 1rem; }
        .count { font-family: 'IBM Plex Mono', monospace; font-size: clamp(0.6rem, 2vw, 0.65rem); color: #444; text-transform: uppercase; letter-spacing: 0.08em; }
        .clear-btn { background: none; border: none; font-family: 'IBM Plex Mono', monospace; font-size: clamp(0.6rem, 2vw, 0.65rem); color: #333; cursor: pointer; text-transform: uppercase; letter-spacing: 0.08em; white-space: nowrap; -webkit-tap-highlight-color: transparent; }
        .empty { padding: 3rem 2rem; text-align: center; font-family: 'IBM Plex Mono', monospace; font-size: clamp(0.7rem, 2.5vw, 0.75rem); color: #2a2a2a; text-transform: uppercase; letter-spacing: 0.1em; }
        .loading { padding: 3rem 2rem; text-align: center; font-family: 'IBM Plex Mono', monospace; font-size: 0.7rem; color: #333; text-transform: uppercase; letter-spacing: 0.1em; }
        @media (max-width: 380px) { .row { gap: 0.4rem; } .cat-btn { padding: 0.3rem 0.5rem; } }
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
          {loading ? (
            <div className="loading">Syncing...</div>
          ) : filtered.length === 0 ? (
            <div className="empty">Nothing here</div>
          ) : filtered.map(todo => (
            <div key={todo.id} className="todo-item" onClick={() => toggle(todo)}>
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
          <button className="clear-btn" onClick={clearDone}>Clear done</button>
        </div>
      </div>
    </div>
  );
}
