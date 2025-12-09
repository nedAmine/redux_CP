import React from 'react';
import Task from './Task';

const ListTask = ({ tasks }) => {

    // sorted list
    const sortedTasks = [...tasks].sort((a, b) => {
        return a.isDone - b.isDone; // false(0) before true(1)
    });

    return (
        <>
            {tasks.length === 0 ? '' :
                <div className='listTaskContainer'>
                    {sortedTasks.map((t) => (
                        <Task key={t.id} task={t} />
                    ))}
                </div>
            }
        </>
    );
}

export default ListTask;
