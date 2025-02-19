import clsx from 'clsx'

interface Props {
    isOpenForm: boolean
    setIsOpenForm: (isOpenForm: boolean) => void
}

export const AddTodoButton = ({ isOpenForm, setIsOpenForm }: Props) => {
    return (
        <button onClick={() => setIsOpenForm(!isOpenForm)} className={
            clsx(
                "py-2 px-4 rounded-md text-white cursor-pointer",
                isOpenForm ? 'bg-red-500 hover:bg-red-700' : 'bg-blue-500 hover:bg-blue-700',
            )
        }>
            {isOpenForm ? 'Close form' : 'Add ToDo'}
        </button>
    )
}