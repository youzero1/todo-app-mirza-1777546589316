import { useTodos } from '@/hooks/useTodos';
import TodoInput from '@/components/todo/TodoInput';
import TodoList from '@/components/todo/TodoList';
import TodoFilter from '@/components/todo/TodoFilter';
import TodoStats from '@/components/todo/TodoStats';
import styles from './Home.module.css';

export default function Home() {
  const {
    todos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    activeCount,
    completedCount,
  } = useTodos();

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>My Todos</h1>
          <p className={styles.subtitle}>Stay organised, get things done</p>
        </header>

        <TodoInput onAdd={addTodo} />

        <TodoStats activeCount={activeCount} completedCount={completedCount} />

        <TodoFilter filter={filter} onFilterChange={setFilter} />

        <TodoList
          todos={todos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
        />

        {completedCount > 0 && (
          <button className={styles.clearBtn} onClick={clearCompleted}>
            Clear completed ({completedCount})
          </button>
        )}
      </div>
    </div>
  );
}
