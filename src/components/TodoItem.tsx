import { useState } from 'react'
import clsx from 'clsx'
import { FaRegEdit } from 'react-icons/fa'
import { FaRegTrashCan, FaCheck, } from 'react-icons/fa6'
import { AiTwotoneInfoCircle } from 'react-icons/ai'
import { IoClose } from 'react-icons/io5'
import { Todo } from '../interfaces/todos';
import { getFormatedDate } from '../helpers';
import { useToggleDialog } from '../hooks/useToggleDialog'
import { deleteTodo as deleteTodoFn, updateTodo as updateTodoFn } from '../api/todosApi'
import { useAction } from '../hooks/useActions'

interface Props {
    todo: Todo
}

export const TodoItem = ({ todo }: Props) => {


    const [isEditing, setIsEditing] = useState(false)
    const [data, setData] = useState({
        title: todo.title,
        description: todo.description
    })
    const { dialogRef, isOpenDialog } = useToggleDialog()

    const deleteTodo = useAction({ mutationFn: deleteTodoFn })
    const updateTodo = useAction({ mutationFn: updateTodoFn })

    const handleToggleComplete = () => {
        updateTodo.execute({ ...todo, completed: !todo.completed, updatedAt: Date.now() })
    }

    const handleUpdate = () => {
        if (data.title.length > 2) {
            const { title, description } = data
            const updatedTodo: Todo = {
                ...todo,
                title,
                description,
                updatedAt: Date.now()
            }

            updateTodo.execute(updatedTodo)
            setIsEditing(!isEditing)
        }
    }

    const handleDelete = () => {
        const confirm = window.confirm('Are you sure you want to delete this todo?')
        if (confirm) {
            deleteTodo.execute(todo.id)
        }
    }

    return (
        <>
            <li className="relative flex flex-col md:flex-row justify-between flex-start md:items-center gap-2 md:gap-5 text-lg py-2 border-b border-gray-300">
                {
                    isEditing ?

                        <div className="flex flex-col w-full gap-3">
                            <input onChange={e => setData({ ...data, title: e.target.value })} className="border p-1 rounded-md bg-gray-100" type="text" placeholder="Type a title" autoFocus defaultValue={todo.title} />
                            <textarea onChange={e => setData({ ...data, description: e.target.value })} className="border p-2 rounded-md bg-gray-100" placeholder="Type a description (optional)" defaultValue={todo.description} />
                        </div>

                        :
                        <>
                            <label className={
                                clsx(
                                    "flex gap-2 items-center cursor-pointer md:flex-2",
                                    todo.completed && 'line-through'
                                )
                            }>
                                <input onChange={handleToggleComplete} type="checkbox"
                                    defaultChecked={todo.completed} className="h-4 w-4 cursor-pointer" />
                                {todo.title}
                            </label>
                            <p className="text-[10px] text-zinc-500 md:flex-1">Last Updated {getFormatedDate(todo.updatedAt)}</p>
                        </>
                }
                <div className="flex gap-2 items-center md:justify-end md:flex-1">


                    {
                        isEditing ?
                            <>
                                <IoClose size={23} onClick={() => setIsEditing(!setIsEditing)} className="text-red-600 cursor-pointer" />
                                <FaCheck onClick={handleUpdate} className={
                                    clsx(
                                        data.title.length < 3 ? "text-green-200 cursor-not-allowed" : "text-green-600 cursor-pointer"
                                    )
                                } />
                            </>
                            :
                            <>
                                {
                                    todo.description?.length ?
                                        <div ref={dialogRef} className="cursor-pointer">
                                            <AiTwotoneInfoCircle />
                                        </div>
                                        : null
                                }

                               { !todo.completed && <FaRegEdit onClick={() => setIsEditing(!isEditing)} className="cursor-pointer" /> }
                                <FaRegTrashCan onClick={handleDelete} className="cursor-pointer" />
                            </>
                    }


                </div>
                {
                    isOpenDialog &&
                    <div className="triangle absolute z-10 bottom-[-40px] left-[-20px] md:top-[-35px] md:left-auto md:right-0 md:bottom-auto bg-zinc-800 rounded-md text-white text-[9.5px] p-3 opacity-95">
                        {todo.description}
                    </div>
                }
            </li>
        </>
    )
}
