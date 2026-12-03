import React from 'react';

function TaskList({ tasks, lastAddedTask }) {
  return (
    <div>
      <ul className="task-list">
        {tasks.map((task, index) => (
          <li key={index} className="task-item">
            {task}
          </li>
        ))}
      </ul>
      
      <div className="task-message mt-3">
        {lastAddedTask
          ? `Task added: ${lastAddedTask}!`
          : 'Add a task to get started!'}
      </div>
    </div>
  );
}

export default TaskList;