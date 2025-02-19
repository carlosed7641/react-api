import { useState } from 'react'
import { CgSpinner } from 'react-icons/cg'
import { AddTodoButton, AddTodoForm, Header } from '../components'
import { useTodos } from '../hooks/useTodos'
import { TodoList } from '../components/TodoList';

export const TodoPage = () => {

  const [isOpenForm, setIsOpenForm] = useState(false)
  const { todos, isLoading } = useTodos()
  const pendingTodos = todos?.filter(td => !td.completed) ?? []
  const doneTodos = todos?.filter(td => td.completed) ?? []

  return (
    <>
      <Header />
      {
        isLoading ?
          <div className="h-screen flex items-center justify-center">
            <CgSpinner size={50} className="text-blue-500 animate-spin" />
          </div>
          :

          <>
            <section className="bg-cyan-50 py-6 px-7">
              <div className="flex items-center justify-between">
                <p className="text-3xl font-bold">Todos ({todos?.length}) </p>
                <AddTodoButton
                  isOpenForm={isOpenForm}
                  setIsOpenForm={setIsOpenForm}
                />
              </div>
              <AddTodoForm 
                isOpenForm={isOpenForm}
                setIsOpenForm={setIsOpenForm}
              />
            </section>
            {
              todos?.length ?
                <section className="md:flex">
                  <TodoList
                    todos={pendingTodos}
                    title="❌ Pending Todos"
                    classes="bg-red-100"
                  />
                  <TodoList
                    todos={doneTodos}
                    title="✅ Done Todos"
                    classes="bg-green-100" />
                </section>
                :
                <div className="h-screen flex items-center justify-center text-3xl">
                  There are no todos yet
                </div>
            }
          </>
      }
    </>
  )
}
