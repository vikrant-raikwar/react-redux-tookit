import { useDispatch } from "react-redux"
import { deleteTask,completeTask } from "../redux/taskSlice"

export const Item = ({item})=>{
    const dispatch = useDispatch()
    const filterTask = () => {
        dispatch(deleteTask(item.id))
    }
    const markComplete = (flag) => {
        dispatch(completeTask({'id':item.id,'isCompleted':flag}))
    }
    return(
        <li className={`list-item ${item.completed ? 'completed' : ''}`}>
          {item.name}
          {!item.completed && <button onClick={()=>markComplete(true)}>complete</button>}
          {item.completed && <button onClick={()=>markComplete(false)}>incompete</button>}
          <button onClick={filterTask}>Delete</button>
        </li>
    )
}