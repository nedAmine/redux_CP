import React from 'react';
import { useDispatch } from 'react-redux';
import { editTask } from '../redux/taskHandler';

const Task = ({ task }) => {

    const dispatch = useDispatch();

    const handleDescriptionChange = (e) => {
        dispatch(editTask({ id: task.id, description: e.target.value }));
    };

    const handleIsDoneChange = (e) => {
        dispatch(editTask({ id: task.id, isDone: e.target.checked }))
    };

    return (
        <div className='task'>
            <span className={task.isDone ? "task-done" : ""} key={`l_${task.id}`} id={`l_${task.id}`}>
                Task{task.id}/
            </span>
            <input className={`form-control ${task.isDone ? "task-done" : ""}`} key={`int_${task.id}`} id={`int_${task.id}`}
                type="text"
                value={task.description}
                onChange={handleDescriptionChange}
            />
            <input className='form-check-input' key={`incb_${task.id}`} id={`incb_${task.id}`}
                type="checkbox"
                checked={task.isDone}
                onChange={handleIsDoneChange}
            />
        </div>
    );
}

export default Task;
