import { createContext } from 'react'
import { Todo } from '../interfaces/todos'

interface Props {
    todos: Todo[] | undefined
    isLoading: boolean
    error: Error | null
}

export const ApiContext = createContext<Props>({
    todos: [],
    isLoading: false,
    error: null
})