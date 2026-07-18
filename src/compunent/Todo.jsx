
const Todo = ({ task, isDone }) => {
// return isDone ? <li>Done: {task}</li> : <li>Not Done: {task}</li>;
return isDone ?? <li>Done: {task}</li>;

   
};

export default Todo;