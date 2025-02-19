import { useQuery } from '@tanstack/react-query'
import { getAllTodos } from '../../api/todosApi'
import { ApiContext } from '../../context/apiContext'


export const DataProvider = ({ children }: React.PropsWithChildren) => {

    const { data: todos, isLoading, error } = useQuery({
        queryKey: ['todos'],
        queryFn: getAllTodos,
    })

    const value = {
        todos,
        isLoading,
        error
    }

    return (
        <ApiContext.Provider value={value}>
            {children}
        </ApiContext.Provider>
    )
}
