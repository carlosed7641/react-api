import { FaListAlt } from 'react-icons/fa'
import { useTodos } from '../hooks/useTodos'

export const Header = () => {

  const { todos } = useTodos()

  return (
    <header className="sticky top-0 flex justify-between items-center py-3.5 px-7 bg-blue-500 text-white text-lg">
      <p>MyTodos</p>
      <div className="relative">
        <FaListAlt size={20} />
        {
          (todos?.length && todos.length > 0) ?
          <span className="h-4 w-4 absolute top-[-8px] bg-red-500 text-white rounded-full text-[10px] flex justify-center items-center left-[-10px] bottom-2.5">{todos?.length}</span>
          : ''
        }
      </div>
    </header>
  )
}
