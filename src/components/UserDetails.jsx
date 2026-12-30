import React from 'react'
import { useParams } from 'react-router'

export default function UserDetails() {
  const params = useParams()

  return <p>Details of user ID: {params.userId}</p>
}
