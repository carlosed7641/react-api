import { useMutation, useQueryClient } from '@tanstack/react-query'

interface UseActionProps<T, R> {
    mutationFn: (data: T) => Promise<R>
    onSuccessFn?: () => void
}

export const useAction = <T, R>({ mutationFn, onSuccessFn }: UseActionProps<T, R>) => {

    const queryClient = useQueryClient()
    const mutation = useMutation({
        mutationFn,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['todos'] })
            if (onSuccessFn) {
                onSuccessFn()
            }
        }
    })

    return {
        execute: mutation.mutate,
        isLoading: mutation.isPending,
        isError: mutation.isError
    }
}