import React, { useState, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { insertTask } from '../redux/taskHandler';
import usePopup from '../tools/usePopup'
import PopupMessage from '../tools/PopupMessage';

const Addtask = ({tasks}) => {

    //definitions
    const inputRef = useRef();
    const dispatch = useDispatch();
    const [description, setDescription] = useState("");
    
    const { popup, showPopup, closePopup } = usePopup();

    //create a new task object and add it to store using dispatch
    const addNewTask = () => {
        if (description.trim() !== ""){
            const newTask = {
                id: tasks.length + 1,
                description: description,
                isDone:false
            }

            dispatch(insertTask(newTask))
            setDescription("");
        }
        else{
            console.log("required!");
            showPopup(inputRef.current, "description is required!", 0, "warning")
        }
    }

    return (
        <div className='taskForm'>
            <div className="input-group mb-3">
                <input ref={inputRef} type="text" className="form-control" placeholder="Task description ..." 
                aria-label="Task description" aria-describedby="basic-addon2" 
                value={description}
                onChange={(e) => setDescription(e.target.value)} />
                <div className="input-group-append">
                    <button className="btn btn-outline-success brd0" onClick={addNewTask} type="button">Confirm</button>
                </div>
                
                {/* Popup */}
                <PopupMessage popup={popup} closePopup={closePopup} />
            </div>
        </div>
    );
}

export default Addtask;
