import React from 'react'
import useAuth from '../context/useAuth'

const ReadData = () => {
  const { user } = useAuth();
  return (
    <div>Read Data {user?.name}</div>
  )
}

export default ReadData