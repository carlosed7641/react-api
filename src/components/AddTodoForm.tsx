import clsx from 'clsx'
import { FieldValues, useForm } from 'react-hook-form'
import { addTodo as addTodoFn } from '../api/todosApi'
import { Todo } from '../interfaces/todos'
import { useAction } from '../hooks/useActions'

interface Props {
    isOpenForm: boolean
    setIsOpenForm: (isOpenForm: boolean) => void
}

export const AddTodoForm = ({ isOpenForm, setIsOpenForm }: Props) => {

    const { register, handleSubmit, formState, reset } = useForm({})
    const { isValid } = formState
    const addTodo = useAction({
        mutationFn: addTodoFn,
        onSuccessFn: () => {
            setIsOpenForm(false)
            reset()
        }
    })


    const onSubmit = (data: FieldValues) => {
        const newTodo = {
            ...data,
            completed: false,
            updatedAt: Date.now(),
        }

        addTodo.execute(newTodo as Todo)
    }

    return (
        <>
            {
                <form
                    className={clsx(
                        "max-w-96 mx-auto bg-white flex flex-col gap-5 shadow-lg rounded-md transition-all duration-500 ease-in-out",
                        isOpenForm ? "opacity-100 scale-100 h-auto mt-5 p-5" : "opacity-0 scale-95 h-0 overflow-hidden"
                    )}
                    onSubmit={handleSubmit(onSubmit)}>
                    <label className="flex flex-col gap-3">
                        Title
                        <input className="border p-2 rounded-md bg-gray-100" {...register("title", { required: true, minLength: 3 })} type="text" placeholder="Type a title" />
                    </label>
                    <label className="flex flex-col gap-3">
                        Description (optional)
                        <textarea className="border p-2 rounded-md bg-gray-100" {...register("description")} />
                    </label>
                    <input className="bg-blue-500 p-2 rounded-md text-white cursor-pointer disabled:bg-blue-300 disabled:cursor-not-allowed" disabled={!isValid || addTodo.isLoading} type="submit" value="Agregar" />
                </form>
            }
        </>
    )
}
