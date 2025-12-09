import { useSelector } from 'react-redux';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from 'react';
import { Modal } from 'react-bootstrap';
import Addtask from './components/Addtask';
import ListTask from './components/ListTask';

function App() {

  //get the task list from redux store
  const tasks = useSelector((state) => state.taskHandler.tasks);

  //showing bootstrap modal to add new movie by displaying Addtask component
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const hanldeShow = () => setShow(true);

  return (
    <div className="App">
      <header className="App-header">
        <h1>TO DO LIST</h1>
        <button className='btn btn-warning' onClick={hanldeShow}>Add new task</button>

        {/* Display Modal to add new task */}
        <Modal className='myModal' show={show} onHide={handleClose}>
          
          <Modal.Header closeButton>
            <Modal.Title>Add a new task</Modal.Title>
          </Modal.Header>

          <Modal.Body>
            <Addtask tasks={tasks} />
          </Modal.Body>

          <Modal.Footer>
            <button className='btn btn-danger brd0' onClick={handleClose}>
              Exit
            </button>
          </Modal.Footer>

        </Modal>

        <ListTask tasks={tasks}/>

      </header>
    </div>
  );
}

export default App;
