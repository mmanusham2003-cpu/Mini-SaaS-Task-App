import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { taskAPI } from '../services/api';
import Navbar from '../components/Navbar';
import TaskItem from '../components/TaskItem';
import toast from 'react-hot-toast';
import { HiOutlinePlus, HiOutlineClipboardList, HiOutlineCheckCircle, HiOutlineClock } from 'react-icons/hi';

const Dashboard = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [filter, setFilter] = useState('all');

  useEffect(() => { fetchTasks(); }, []);

  const fetchTasks = async () => {
    try {
      const res = await taskAPI.getTasks();
      setTasks(res.data.tasks);
    } catch (err) {
      toast.error('Failed to fetch tasks.');
    } finally { setLoading(false); }
  };

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!newTask.trim()) { toast.error('Please enter a task.'); return; }
    setAdding(true);
    try {
      const res = await taskAPI.createTask({ title: newTask.trim() });
      setTasks([res.data.task, ...tasks]);
      setNewTask('');
      toast.success('Task added!');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to add task.');
    } finally { setAdding(false); }
  };

  const handleToggleStatus = async (id, newStatus) => {
    try {
      await taskAPI.updateTask(id, { status: newStatus });
      setTasks(tasks.map(t => t.id === id ? { ...t, status: newStatus } : t));
      toast.success(newStatus === 'completed' ? 'Task completed! ✅' : 'Task reopened.');
    } catch { toast.error('Failed to update task.'); }
  };

  const handleDelete = async (id) => {
    try {
      await taskAPI.deleteTask(id);
      setTasks(tasks.filter(t => t.id !== id));
      toast.success('Task deleted.');
    } catch { toast.error('Failed to delete task.'); }
  };

  const filteredTasks = tasks.filter(t => {
    if (filter === 'pending') return t.status === 'pending';
    if (filter === 'completed') return t.status === 'completed';
    return true;
  });

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'completed').length;
  const pendingTasks = totalTasks - completedTasks;

  const statCards = [
    { label: 'Total Tasks', value: totalTasks, icon: <HiOutlineClipboardList size={22}/>, color: 'var(--accent-primary)' },
    { label: 'Completed', value: completedTasks, icon: <HiOutlineCheckCircle size={22}/>, color: 'var(--accent-secondary)' },
    { label: 'Pending', value: pendingTasks, icon: <HiOutlineClock size={22}/>, color: 'var(--accent-warning)' },
  ];

  const filterBtns = [
    { key: 'all', label: 'All' },
    { key: 'pending', label: 'Pending' },
    { key: 'completed', label: 'Completed' },
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <div className="bg-pattern" />
      <Navbar />
      <main style={{ maxWidth: '800px', margin: '0 auto', padding: '32px 20px 60px' }}>
        {/* Greeting */}
        <div className="animate-fade-in-up" style={{ marginBottom: '32px' }}>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, letterSpacing: '-0.5px', marginBottom: '4px' }}>
            Hello, <span className="gradient-text">{user?.name || user?.email?.split('@')[0] || 'there'}</span> 👋
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Here&apos;s your task overview for today</p>
        </div>

        {/* Stat Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '32px' }}>
          {statCards.map((s, i) => (
            <div key={i} className="animate-fade-in-up glass" style={{ padding: '20px', borderRadius: 'var(--radius-md)', animationDelay: `${i * 0.1}s` }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: s.color }}>{s.icon}</span>
              </div>
              <p style={{ fontSize: '1.8rem', fontWeight: 800, color: s.color }}>{s.value}</p>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>{s.label}</p>
            </div>
          ))}
        </div>

        {/* Add Task Form */}
        <form onSubmit={handleAddTask} className="animate-fade-in-up" style={{ display: 'flex', gap: '12px', marginBottom: '28px', animationDelay: '0.3s' }}>
          <input
            type="text" id="new-task-input" placeholder="What needs to be done?" value={newTask}
            onChange={(e) => setNewTask(e.target.value)} className="input-field" style={{ flex: 1 }}
          />
          <button type="submit" id="add-task-btn" className="btn-primary" disabled={adding}
            style={{ display: 'flex', alignItems: 'center', gap: '6px', whiteSpace: 'nowrap', padding: '12px 24px' }}>
            <HiOutlinePlus size={18} /> {adding ? 'Adding...' : 'Add Task'}
          </button>
        </form>

        {/* Filter Tabs */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
          {filterBtns.map(f => (
            <button key={f.key} onClick={() => setFilter(f.key)}
              style={{
                padding: '8px 20px', borderRadius: 'var(--radius-xl)', fontSize: '0.85rem', fontWeight: 600,
                cursor: 'pointer', transition: 'all 0.3s ease', fontFamily: 'var(--font-main)', border: 'none',
                background: filter === f.key ? 'var(--accent-primary)' : 'var(--bg-card)',
                color: filter === f.key ? 'white' : 'var(--text-secondary)',
              }}>
              {f.label}
            </button>
          ))}
        </div>

        {/* Task List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>Loading tasks...</div>
          ) : filteredTasks.length === 0 ? (
            <div className="glass animate-fade-in" style={{ textAlign: 'center', padding: '60px 20px', borderRadius: 'var(--radius-lg)' }}>
              <div style={{ fontSize: '3rem', marginBottom: '16px' }}>
                {filter === 'completed' ? '🎯' : filter === 'pending' ? '✨' : '📝'}
              </div>
              <p style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>
                {filter === 'all' ? 'No tasks yet' : `No ${filter} tasks`}
              </p>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                {filter === 'all' ? 'Add your first task above to get started!' : 'Try changing the filter.'}
              </p>
            </div>
          ) : (
            filteredTasks.map((task, idx) => (
              <TaskItem key={task.id} task={task} index={idx} onToggleStatus={handleToggleStatus} onDelete={handleDelete} />
            ))
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
