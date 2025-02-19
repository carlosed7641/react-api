import { useContext } from 'react'
import { ApiContext } from '../context/apiContext'

export const useTodos = () =>  useContext(ApiContext)