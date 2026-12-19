import { useEffect, useMemo, useState } from "react";
import {
  ArrowDownWideNarrow,
  ArrowUpRight,
  CalendarDays,
  Check,
  CheckCheck,
  CheckCircle2,
  Circle,
  ClipboardList,
  Clock3,
  Filter,
  LayoutDashboard,
  ListTodo,
  LogOut,
  Plus,
  Search,
  SlidersHorizontal,
  Sparkles,
  Target,
  Trash2,
  X,
  Pencil,
  LockKeyhole,
  Mail,
  UserRound,
} from "lucide-react";
import { api } from "./api";

const emptyForm = {
  title: "",
  description: "",
  priority: "medium",
  dueDate: "",
  status: "pending",
};
const dateLabel = (value) =>
  value
    ? new Date(value).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "No due date";
const isOverdue = (task) =>
  task.status !== "completed" &&
  task.dueDate &&
  new Date(task.dueDate).setHours(0, 0, 0, 0) < new Date().setHours(0, 0, 0, 0);

function App() {
  const [token, setToken] = useState(() => localStorage.getItem("tm_token"));
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("tm_user"));
    } catch {
      return null;
    }
  });
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [authMode, setAuthMode] = useState("login");
  const [authForm, setAuthForm] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [authBusy, setAuthBusy] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("ASC");

  async function loadTasks() {
    if (!token) return;
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams();
      if (statusFilter !== "all") params.set("status", statusFilter);
      if (priorityFilter !== "all") params.set("priority", priorityFilter);
      params.set("sortBy", "dueDate");
      params.set("order", sortOrder);
      const result = await api.getTasks(params.toString(), token);
      setTasks(result.data || []);
    } catch (err) {
      setError(err.message);
      if (/token|unauthoriz/i.test(err.message)) logout();
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, [token, statusFilter, priorityFilter, sortOrder]);

  const visibleTasks = useMemo(
    () =>
      tasks.filter((task) =>
        `${task.title} ${task.description || ""}`
          .toLowerCase()
          .includes(search.toLowerCase()),
      ),
    [tasks, search],
  );
  const completed = tasks.filter((task) => task.status === "completed").length;
  const pending = tasks.filter((task) => task.status !== "completed").length;
  const overdue = tasks.filter(isOverdue).length;
  const progress = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  function logout() {
    localStorage.removeItem("tm_token");
    localStorage.removeItem("tm_user");
    setToken(null);
    setUser(null);
    setTasks([]);
  }

  async function handleAuth(event) {
    event.preventDefault();
    setAuthBusy(true);
    setError("");
    try {
      const result =
        authMode === "login"
          ? await api.login({
              email: authForm.email,
              password: authForm.password,
            })
          : await api.register(authForm);
      if (authMode === "register") {
        setNotice("Account created. Sign in to continue.");
        setAuthMode("login");
      } else {
        localStorage.setItem("tm_token", result.token);
        localStorage.setItem("tm_user", JSON.stringify(result.user));
        setToken(result.token);
        setUser(result.user);
        setNotice("Welcome back!");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setAuthBusy(false);
    }
  }

  function openCreate() {
    setEditing(null);
    setForm({ ...emptyForm, dueDate: new Date().toISOString().slice(0, 10) });
    setModalOpen(true);
  }
  function openEdit(task) {
    setEditing(task);
    setForm({
      title: task.title,
      description: task.description || "",
      priority: task.priority,
      dueDate: task.dueDate
        ? new Date(task.dueDate).toISOString().slice(0, 10)
        : "",
      status: task.status,
    });
    setModalOpen(true);
  }

  async function saveTask(event) {
    event.preventDefault();
    setError("");
    try {
      if (editing) {
        // The current API controller expects these new-prefixed update fields.
        const body = {
          newTitle: form.title,
          newDescription: form.description,
          newPriority: form.priority,
          newDueDate: form.dueDate,
          newStatus: form.status,
        };
        await api.updateTask(editing.id, body, token);
        setNotice("Task updated successfully.");
      } else {
        await api.createTask(form, token);
        setNotice("Task created successfully.");
      }
      setModalOpen(false);
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  async function toggleTask(task) {
    try {
      await api.updateTask(
        task.id,
        {
          newTitle: task.title,
          newDescription: task.description || "",
          newPriority: task.priority,
          newDueDate: new Date(task.dueDate).toISOString().slice(0, 10),
          newStatus: task.status === "completed" ? "pending" : "completed",
        },
        token,
      );
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  async function removeTask(task) {
    if (!window.confirm(`Delete “${task.title}”?`)) return;
    try {
      await api.deleteTask(task.id, token);
      setNotice("Task deleted.");
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  if (!token)
    return (
      <AuthScreen
        mode={authMode}
        setMode={setAuthMode}
        form={authForm}
        setForm={setAuthForm}
        onSubmit={handleAuth}
        busy={authBusy}
        error={error}
        notice={notice}
      />
    );

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#home">
          <span className="brand-mark">
            <CheckCheck size={19} />
          </span>
          <span>
            daymark<span className="brand-dot">.</span>
          </span>
        </a>
        <div className="workspace-label">WORKSPACE</div>
        <button className="nav-item active">
          <LayoutDashboard size={18} /> Overview
        </button>
        <button className="nav-item" onClick={() => setStatusFilter("pending")}>
          <ListTodo size={18} /> My tasks{" "}
          <span className="nav-count">{pending}</span>
        </button>
        <button
          className="nav-item"
          onClick={() => setStatusFilter("completed")}
        >
          <CheckCircle2 size={18} /> Completed
        </button>
        <div className="sidebar-bottom">
          <div className="mini-card">
            <div className="mini-icon">
              <Target size={17} />
            </div>
            <strong>Small steps add up.</strong>
            <p>Keep showing up. You're making progress.</p>
            <div className="mini-progress">
              <span style={{ width: `${progress}%` }} />
            </div>
            <small>{progress}% completed</small>
          </div>
          <div className="profile">
            <div className="avatar">
              {(user?.username || "U").slice(0, 1).toUpperCase()}
            </div>
            <div className="profile-copy">
              <strong>{user?.username || "Your workspace"}</strong>
              <span>{user?.email || "Personal account"}</span>
            </div>
            <button
              className="icon-button quiet"
              title="Sign out"
              onClick={logout}
            >
              <LogOut size={17} />
            </button>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">
            Workspace <span>/</span> <b>Overview</b>
          </div>
          <div className="top-actions">
            <span className="today-label">
              <CalendarDays size={15} />
              {new Date().toLocaleDateString(undefined, {
                weekday: "short",
                month: "short",
                day: "numeric",
              })}
            </span>
            <button className="avatar small" title={user?.username}>
              {(user?.username || "U").slice(0, 1).toUpperCase()}
            </button>
          </div>
        </header>
        <section className="page-wrap">
          <div className="welcome-row">
            <div>
              <div className="eyebrow">
                <Sparkles size={14} /> YOUR PERSONAL SPACE
              </div>
              <h1>
                Make room for <span>what matters.</span>
              </h1>
              <p className="subheading">
                A clear plan for today makes a better tomorrow.
              </p>
            </div>
            <button className="primary-button" onClick={openCreate}>
              <Plus size={18} /> New task
            </button>
          </div>
          {notice && (
            <div className="notice">
              <Check size={16} />
              {notice}
              <button onClick={() => setNotice("")}>
                <X size={15} />
              </button>
            </div>
          )}
          {error && (
            <div className="error-banner">
              {error}
              <button onClick={() => setError("")}>
                <X size={15} />
              </button>
            </div>
          )}

          <div className="stats-grid">
            <StatCard
              icon={<ClipboardList size={19} />}
              label="Total tasks"
              value={tasks.length}
              note="In your workspace"
              tone="lavender"
            />
            <StatCard
              icon={<Clock3 size={19} />}
              label="In progress"
              value={pending}
              note="Still on your list"
              tone="peach"
            />
            <StatCard
              icon={<CheckCircle2 size={19} />}
              label="Completed"
              value={completed}
              note={`${progress}% of all tasks`}
              tone="mint"
            />
            <StatCard
              icon={<CalendarDays size={19} />}
              label="Overdue"
              value={overdue}
              note="Need your attention"
              tone="rose"
            />
          </div>

          <section className="task-panel">
            <div className="panel-heading">
              <div>
                <h2>Your tasks</h2>
                <p>Stay focused. One thing at a time.</p>
              </div>
              <div className="task-total">
                {visibleTasks.length}{" "}
                {visibleTasks.length === 1 ? "task" : "tasks"}
              </div>
            </div>
            <div className="toolbar">
              <label className="search-box">
                <Search size={17} />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search your tasks..."
                />
              </label>
              <div className="filter-controls">
                <label className="select-wrap">
                  <Filter size={15} />
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                  >
                    <option value="all">All status</option>
                    <option value="pending">Pending</option>
                    <option value="completed">Completed</option>
                  </select>
                </label>
                <label className="select-wrap">
                  <SlidersHorizontal size={15} />
                  <select
                    value={priorityFilter}
                    onChange={(e) => setPriorityFilter(e.target.value)}
                  >
                    <option value="all">All priorities</option>
                    <option value="high">High priority</option>
                    <option value="medium">Medium priority</option>
                    <option value="low">Low priority</option>
                  </select>
                </label>
                <button
                  className="icon-button sort-button"
                  title="Toggle due-date sort"
                  onClick={() =>
                    setSortOrder(sortOrder === "ASC" ? "DESC" : "ASC")
                  }
                >
                  {sortOrder === "ASC" ? (
                    <ArrowDownWideNarrow size={17} />
                  ) : (
                    <ArrowUpRight size={17} />
                  )}
                </button>
              </div>
            </div>
            {loading ? (
              <div className="empty-state">
                <div className="spinner" />
                Loading your tasks...
              </div>
            ) : visibleTasks.length ? (
              <div className="task-list">
                {visibleTasks.map((task) => (
                  <TaskRow
                    key={task.id}
                    task={task}
                    onToggle={() => toggleTask(task)}
                    onEdit={() => openEdit(task)}
                    onDelete={() => removeTask(task)}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-icon">
                  <CheckCheck size={24} />
                </div>
                <h3>
                  {search || statusFilter !== "all" || priorityFilter !== "all"
                    ? "No matching tasks"
                    : "A fresh start."}
                </h3>
                <p>
                  {search || statusFilter !== "all" || priorityFilter !== "all"
                    ? "Try changing your search or filters."
                    : "Add your first task and make today count."}
                </p>
                {!search &&
                  statusFilter === "all" &&
                  priorityFilter === "all" && (
                    <button className="secondary-button" onClick={openCreate}>
                      <Plus size={16} /> Create a task
                    </button>
                  )}
              </div>
            )}
          </section>
          <footer className="footer-note">
            <span>Made for a little more focus.</span>
            <span>
              DAYMARK <i>•</i> PERSONAL TASK MANAGER
            </span>
          </footer>
        </section>
      </main>
      {modalOpen && (
        <TaskModal
          form={form}
          setForm={setForm}
          editing={editing}
          onClose={() => setModalOpen(false)}
          onSubmit={saveTask}
        />
      )}
    </div>
  );
}

function StatCard({ icon, label, value, note, tone }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${tone}`}>{icon}</div>
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
      <div className="stat-note">{note}</div>
    </div>
  );
}

function TaskRow({ task, onToggle, onEdit, onDelete }) {
  return (
    <article
      className={`task-row ${task.status === "completed" ? "is-complete" : ""}`}
    >
      <button
        className="task-check"
        onClick={onToggle}
        title={task.status === "completed" ? "Mark pending" : "Mark completed"}
      >
        {task.status === "completed" ? (
          <CheckCircle2 size={21} />
        ) : (
          <Circle size={21} />
        )}
      </button>
      <div className="task-main">
        <div className="task-title-line">
          <h3>{task.title}</h3>
          {isOverdue(task) && <span className="overdue-pill">Overdue</span>}
        </div>
        {task.description && <p>{task.description}</p>}
        <div className="task-meta">
          <span className="due-meta">
            <CalendarDays size={13} />
            {dateLabel(task.dueDate)}
          </span>
          <span className={`priority-pill ${task.priority}`}>
            {task.priority} priority
          </span>
          <span className={`status-pill ${task.status}`}>{task.status}</span>
        </div>
      </div>
      <div className="row-actions">
        <button className="icon-button" title="Edit task" onClick={onEdit}>
          <Pencil size={16} />
        </button>
        <button
          className="icon-button danger-hover"
          title="Delete task"
          onClick={onDelete}
        >
          <Trash2 size={16} />
        </button>
      </div>
    </article>
  );
}

function TaskModal({ form, setForm, editing, onClose, onSubmit }) {
  const update = (key, value) =>
    setForm((current) => ({ ...current, [key]: value }));
  return (
    <div
      className="modal-backdrop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <form className="task-modal" onSubmit={onSubmit}>
        <div className="modal-heading">
          <div>
            <span className="eyebrow">TASK DETAILS</span>
            <h2>{editing ? "Edit task" : "Create a task"}</h2>
            <p>Give your next step a clear shape.</p>
          </div>
          <button type="button" className="icon-button" onClick={onClose}>
            <X size={19} />
          </button>
        </div>
        <label className="field-label">
          Task title
          <input
            required
            minLength="3"
            maxLength="100"
            value={form.title}
            onChange={(e) => update("title", e.target.value)}
            placeholder="e.g. Prepare project presentation"
          />
        </label>
        <label className="field-label">
          Description <span>Optional</span>
          <textarea
            rows="3"
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
            placeholder="Add a little context..."
          />
        </label>
        <div className="form-two">
          <label className="field-label">
            Due date
            <input
              required
              type="date"
              value={form.dueDate}
              onChange={(e) => update("dueDate", e.target.value)}
            />
          </label>
          <label className="field-label">
            Priority
            <select
              value={form.priority}
              onChange={(e) => update("priority", e.target.value)}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </label>
        </div>
        <label className="field-label">
          Status
          <select
            value={form.status}
            onChange={(e) => update("status", e.target.value)}
          >
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
        </label>
        <div className="modal-actions">
          <button type="button" className="secondary-button" onClick={onClose}>
            Cancel
          </button>
          <button className="primary-button" type="submit">
            {editing ? "Save changes" : "Create task"}{" "}
            <ArrowUpRight size={16} />
          </button>
        </div>
      </form>
    </div>
  );
}

function AuthScreen({
  mode,
  setMode,
  form,
  setForm,
  onSubmit,
  busy,
  error,
  notice,
}) {
  const register = mode === "register";
  const update = (key, value) =>
    setForm((current) => ({ ...current, [key]: value }));
  return (
    <div className="auth-screen">
      <div className="auth-art">
        <div className="art-orbit orbit-one" />
        <div className="art-orbit orbit-two" />
        <div className="art-copy">
          <a className="brand light" href="#home">
            <span className="brand-mark">
              <CheckCheck size={19} />
            </span>
            <span>
              daymark<span className="brand-dot">.</span>
            </span>
          </a>
          <div className="art-message">
            <span className="art-kicker">A CALMER WAY TO GET THINGS DONE</span>
            <h1>
              Make every
              <br />
              day <em>count.</em>
            </h1>
            <p>
              Gather your thoughts, find your focus, and move forward with
              intention.
            </p>
            <div className="art-checks">
              <span>
                <Check size={15} /> Keep your priorities clear
              </span>
              <span>
                <Check size={15} /> Celebrate every small win
              </span>
            </div>
          </div>
          <div className="art-foot">A LITTLE PROGRESS, EVERY DAY.</div>
        </div>
      </div>
      <div className="auth-side">
        <div className="auth-form-wrap">
          <div className="mobile-brand">
            <span className="brand-mark">
              <CheckCheck size={18} />
            </span>{" "}
            daymark<span className="brand-dot">.</span>
          </div>
          <div className="auth-heading">
            <span className="eyebrow">YOUR SPACE TO FOCUS</span>
            <h2>{register ? "Create your account" : "Welcome back."}</h2>
            <p>
              {register
                ? "Start building a more intentional day."
                : "Pick up where you left off."}
            </p>
          </div>
          {notice && (
            <div className="notice">
              <Check size={15} />
              {notice}
            </div>
          )}
          {error && <div className="error-banner">{error}</div>}
          <form onSubmit={onSubmit} className="auth-form">
            {register && (
              <label className="field-label">
                Username
                <div className="input-icon">
                  <UserRound size={17} />
                  <input
                    required
                    minLength="3"
                    value={form.username}
                    onChange={(e) => update("username", e.target.value)}
                    placeholder="Your name"
                  />
                </div>
              </label>
            )}
            <label className="field-label">
              Email address
              <div className="input-icon">
                <Mail size={17} />
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  placeholder="you@example.com"
                />
              </div>
            </label>
            <label className="field-label">
              Password
              <div className="input-icon">
                <LockKeyhole size={17} />
                <input
                  required
                  type="password"
                  minLength="6"
                  value={form.password}
                  onChange={(e) => update("password", e.target.value)}
                  placeholder="Enter your password"
                />
              </div>
            </label>
            <button className="primary-button auth-submit" disabled={busy}>
              {busy
                ? "Please wait..."
                : register
                  ? "Create account"
                  : "Sign in"}{" "}
              <ArrowUpRight size={17} />
            </button>
          </form>
          <div className="auth-switch">
            {register ? "Already have an account?" : "New to Daymark?"}{" "}
            <button onClick={() => setMode(register ? "login" : "register")}>
              {register ? "Sign in" : "Create an account"}
            </button>
          </div>
          <div className="auth-security">
            <LockKeyhole size={13} /> Your tasks are private to your account.
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
