import { TodoItem } from "./TodoItem"
import { Todo } from '../interfaces/todos'

interface Props {
    todos: Todo[]
    title: string
    classes?: string
}

export const TodoList = ({ todos, title, classes }: Props) => {

    return (
        <div className={`${classes} md:h-screen md:w-1/2 py-6 md:px-7 flex justify-center`}>
            <ul className="bg-white w-5/6 p-10 h-fit rounded-md shadow-lg">
                <p className="text-center text-xl md:text-3xl mb-4 font-bold">{title} { todos.length ? `(${todos.length})` : ''}</p>
                <hr className="text-gray-300" />
                {
                    todos.length > 0 ?
                        <div className="flex flex-col">
                            {todos?.map(todo => (
                                <TodoItem key={todo.id} todo={todo} />
                            ))}
                        </div>
                    : <p className="text-center text-2xl py-2">No Todos</p>
                }
            </ul>
        </div>
    )
}
