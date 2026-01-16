import React from 'react';
import styles from './TodoItem.module.css';

function TodoItem({ todo, onToggle, onRemove }) {
  return (
    <li className={styles.item}>
      <span
        className={todo.completed ? styles.completed : ''}
        onClick={() => onToggle(todo.id)}
        title="Toggle complete"
      >
        {todo.text}
      </span>
      <button onClick={() => onRemove(todo.id)} className={styles.removeBtn}>
        ✕
      </button>
    </li>
  );
}

export default TodoItem;
