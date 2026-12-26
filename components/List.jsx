import { useDispatch, useSelector } from "react-redux"
import { Item } from "./Item"
import { addTask } from "../redux/taskSlice"
export const ListMain = ()=>{
    const items = useSelector(state => state.tasks.tasks)
    const dispatch = useDispatch()
    console.log(items);
    const addTodo = ()=>{
        dispatch(addTask('text'))
    }
    return(
    <>
    <button onClick={addTodo}>Add todo</button>
    <ul className="custom-list">
      {items.map((item) => (
        <Item item={item}
          key={item.id}
        >
          {item.name}
        </Item>
      ))}
    </ul>
    </>
    )
}