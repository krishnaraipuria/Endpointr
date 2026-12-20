import { useContext } from 'react'
import { EnvironmentContext } from '../context/EnvironmentContext'

export const useEnvironments = () => useContext(EnvironmentContext)
