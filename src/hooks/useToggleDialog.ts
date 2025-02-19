import { useEffect, useRef, useState } from 'react'


export const useToggleDialog = () => {

    const [isOpenDialog, setIsOpenDialog] = useState(false)
    const dialogRef = useRef<HTMLDivElement>(null)

    useEffect(() => {

        const handleOutsideClick = (e: MouseEvent) => {
            if (dialogRef.current) {
                if (dialogRef.current.contains(e.target as Node)) {
                    setIsOpenDialog(!isOpenDialog)
                    return
                }
                setIsOpenDialog(false)
            }
        }

        document.addEventListener('mousedown', handleOutsideClick)

        return () => {
            document.removeEventListener('mousedown', handleOutsideClick)
        }

    }, [isOpenDialog])

    return {
        isOpenDialog,
        dialogRef
    }

}