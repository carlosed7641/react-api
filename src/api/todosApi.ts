import { Todo } from '../interfaces/todos'
import { apiClient } from './apiClient'

export const getAllTodos = async (): Promise<Todo[]> => {
    const { data } = await apiClient.get<Todo[]>('/todos')
    return data
}

export const addTodo = async (newTodo: Todo) => {
    await apiClient.post('/todos', newTodo)
}

export const deleteTodo = async (todoId: string) => {
    await apiClient.delete(`/todos/${todoId}`)
}

export const updateTodo = async (todo: Todo) => {
    await apiClient.put(`/todos/${todo.id}`, todo)
}