import { useState } from 'react';
import { HiOutlineCheck, HiOutlineTrash, HiOutlineClock, HiOutlineRefresh } from 'react-icons/hi';

const TaskItem = ({ task, onToggleStatus, onDelete, index }) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const [isToggling, setIsToggling] = useState(false);

  const isCompleted = task.status === 'completed';

  const handleToggle = async () => {
    setIsToggling(true);
    try {
      await onToggleStatus(task.id, isCompleted ? 'pending' : 'completed');
    } finally {
      setIsToggling(false);
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await onDelete(task.id);
    } catch {
      setIsDeleting(false);
    }
  };

  return (
    <div
      className="animate-fade-in-up"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        padding: '18px 20px',
        background: 'var(--bg-card)',
        border: `1px solid ${isCompleted ? 'rgba(0, 212, 170, 0.2)' : 'var(--border-color)'}`,
        borderRadius: 'var(--radius-md)',
        transition: 'all 0.3s ease',
        animationDelay: `${index * 0.05}s`,
        opacity: isDeleting ? 0.5 : 1,
        cursor: 'default',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = isCompleted ? 'rgba(0, 212, 170, 0.4)' : 'var(--border-hover)';
        e.currentTarget.style.background = 'var(--bg-card-hover)';
        e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = isCompleted ? 'rgba(0, 212, 170, 0.2)' : 'var(--border-color)';
        e.currentTarget.style.background = 'var(--bg-card)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {/* Status Toggle Button */}
      <button
        onClick={handleToggle}
        disabled={isToggling}
        id={`toggle-task-${task.id}`}
        style={{
          flexShrink: 0,
          width: '36px',
          height: '36px',
          borderRadius: '50%',
          border: `2px solid ${isCompleted ? 'var(--accent-secondary)' : 'var(--border-hover)'}`,
          background: isCompleted
            ? 'linear-gradient(135deg, var(--accent-secondary), #00b894)'
            : 'transparent',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          color: isCompleted ? 'white' : 'var(--text-muted)',
        }}
        title={isCompleted ? 'Mark as Pending' : 'Mark as Completed'}
      >
        {isToggling ? (
          <HiOutlineRefresh size={16} style={{ animation: 'spin 1s linear infinite' }} />
        ) : isCompleted ? (
          <HiOutlineCheck size={16} strokeWidth={3} />
        ) : null}
      </button>

      {/* Task Title */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{
          fontSize: '0.95rem',
          fontWeight: 500,
          color: isCompleted ? 'var(--text-muted)' : 'var(--text-primary)',
          textDecoration: isCompleted ? 'line-through' : 'none',
          transition: 'all 0.3s ease',
          lineHeight: 1.5,
        }}>
          {task.title}
        </p>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginTop: '4px',
        }}>
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            fontSize: '0.75rem',
            fontWeight: 500,
            padding: '2px 10px',
            borderRadius: '20px',
            background: isCompleted
              ? 'rgba(0, 212, 170, 0.1)'
              : 'rgba(255, 165, 2, 0.1)',
            color: isCompleted
              ? 'var(--accent-secondary)'
              : 'var(--accent-warning)',
          }}>
            {isCompleted ? <HiOutlineCheck size={12} /> : <HiOutlineClock size={12} />}
            {isCompleted ? 'Completed' : 'Pending'}
          </span>
          <span style={{
            fontSize: '0.7rem',
            color: 'var(--text-muted)',
          }}>
            {new Date(task.createdAt).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </span>
        </div>
      </div>

      {/* Delete Button */}
      <button
        onClick={handleDelete}
        disabled={isDeleting}
        id={`delete-task-${task.id}`}
        style={{
          flexShrink: 0,
          width: '36px',
          height: '36px',
          borderRadius: 'var(--radius-sm)',
          border: '1px solid transparent',
          background: 'transparent',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          color: 'var(--text-muted)',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.color = 'var(--accent-danger)';
          e.currentTarget.style.background = 'rgba(255, 71, 87, 0.1)';
          e.currentTarget.style.borderColor = 'rgba(255, 71, 87, 0.3)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = 'var(--text-muted)';
          e.currentTarget.style.background = 'transparent';
          e.currentTarget.style.borderColor = 'transparent';
        }}
        title="Delete task"
      >
        <HiOutlineTrash size={16} />
      </button>
    </div>
  );
};

export default TaskItem;
