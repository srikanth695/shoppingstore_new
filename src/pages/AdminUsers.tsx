import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useAuthStore } from '../store/authStore'
import '../styles/admin.css'

interface User {
  _id: string
  name: string
  email: string
  role: 'user' | 'admin'
}

export default function AdminUsers() {
  const { user } = useAuthStore()
  const navigate = useNavigate()
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user?.role !== 'admin') {
      toast.error('Access denied')
      navigate('/')
    } else {
      fetchUsers()
    }
  }, [user, navigate])

  const fetchUsers = async () => {
    try {
      const response = await fetch('/api/users', {
        credentials: 'include'
      })
      if (!response.ok) throw new Error('Failed to fetch users')
      const data = await response.json()
      setUsers(Array.isArray(data) ? data : [])
    } catch (error) {
      toast.error('Failed to fetch users')
    } finally {
      setLoading(false)
    }
  }

  const handleRoleChange = async (userId: string, newRole: 'user' | 'admin') => {
    try {
      const response = await fetch(`/api/users/${userId}/role`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ role: newRole })
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to update role')
      }

      toast.success(`User role updated to ${newRole}`)
      fetchUsers()
    } catch (error: any) {
      toast.error(error.message || 'Failed to update role')
    }
  }

  if (loading) return <div className="admin-container"><p>Loading users...</p></div>

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>User Management</h1>
      </div>

      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u._id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>
                  <span className={`role-badge ${u.role}`}>
                    {u.role.toUpperCase()}
                  </span>
                </td>
                <td>
                  {u.role === 'user' ? (
                    <button
                      className="edit-btn"
                      onClick={() => handleRoleChange(u._id, 'admin')}
                    >
                      Make Admin
                    </button>
                  ) : (
                    <button
                      className="edit-btn"
                      onClick={() => handleRoleChange(u._id, 'user')}
                    >
                      Make User
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
