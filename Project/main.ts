import React, { useState } from 'react';
import './App.css';

interface Task {
  id: number;
  text: string;
  done: boolean;
}

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, text: 'Push code to GitHub', done: true },
    { id: 2, text: 'Deploy project on Vercel', done: false },
  ]);
  const [input, setInput] = useState('');

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: input.trim(), done: false }]);
    setInput('');
  };

  const toggleTask = (id: number) => {
    setTasks(tasks.map(t => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const removeTask = (id: number) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return React.createElement(
    'div',
    { className: 'container' },
    React.createElement(
      'div',
      { className: 'card' },
      React.createElement('h1', null, 'Quick Tasks'),
      React.createElement('p', { className: 'subtitle' }, 'Demo React + TypeScript app for Vercel deploy'),
      React.createElement(
        'form',
        { onSubmit: addTask, className: 'form' },
        React.createElement('input', {
          type: 'text',
          value: input,
          onChange: (e: React.ChangeEvent<HTMLInputElement>) => setInput(e.target.value),
          placeholder: 'Add a new task...',
        }),
        React.createElement('button', { type: 'submit' }, 'Add'),
      ),
      React.createElement(
        'ul',
        { className: 'list' },
        tasks.map((task) =>
          React.createElement(
            'li',
            { key: task.id, className: task.done ? 'done' : '' },
            React.createElement('span', { onClick: () => toggleTask(task.id) }, task.text),
            React.createElement('button', { className: 'delete', onClick: () => removeTask(task.id) }, '✕'),
          ),
        ),
      ),
    ),
  );
}