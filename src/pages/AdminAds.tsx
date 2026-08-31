import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useAuthStore } from '../store/authStore'
import '../styles/admin.css'

interface Advertisement {
  _id: string
  text: string
  imageUrl: string
  isActive: boolean
  targetRole: 'all' | 'user' | 'admin'
}

export default function AdminAds() {
  const { user } = useAuthStore()
  const navigate = useNavigate()
  const [ads, setAds] = useState<Advertisement[]>([])
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingAd, setEditingAd] = useState<Advertisement | null>(null)

  const [formData, setFormData] = useState({
    text: '',
    imageUrl: '',
    isActive: true,
    targetRole: 'all' as 'all' | 'user' | 'admin'
  })

  useEffect(() => {
    if (user?.role !== 'admin') {
      toast.error('Access denied')
      navigate('/')
    } else {
      fetchAds()
    }
  }, [user, navigate])

  const fetchAds = async () => {
    try {
      const response = await fetch('/api/ads')
      const data = await response.json()
      setAds(Array.isArray(data) ? data : [])
    } catch (error) {
      toast.error('Failed to fetch ads')
    }
  }

  const handleOpenForm = (ad?: Advertisement) => {
    if (ad) {
      setEditingAd(ad)
      setFormData({
        text: ad.text,
        imageUrl: ad.imageUrl,
        isActive: ad.isActive,
        targetRole: ad.targetRole
      })
    } else {
      setEditingAd(null)
      setFormData({
        text: '',
        imageUrl: '',
        isActive: true,
        targetRole: 'all'
      })
    }
    setIsFormOpen(true)
  }

  const handleCloseForm = () => {
    setIsFormOpen(false)
    setEditingAd(null)
    setFormData({ text: '', imageUrl: '', isActive: true, targetRole: 'all' })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const url = editingAd ? `/api/ads/${editingAd._id}` : '/api/ads'
    const method = editingAd ? 'PUT' : 'POST'

    try {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(formData)
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Operation failed')
      }

      toast.success(editingAd ? 'Ad updated!' : 'Ad created!')
      handleCloseForm()
      fetchAds()
    } catch (error: any) {
      toast.error(error.message || 'Operation failed')
    }
  }

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this ad?')) return

    try {
      const response = await fetch(`/api/ads/${id}`, {
        method: 'DELETE',
        credentials: 'include'
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Delete failed')
      }

      toast.success('Ad deleted')
      fetchAds()
    } catch (error: any) {
      toast.error(error.message || 'Delete failed')
    }
  }

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>Advertisement Management</h1>
        <button className="add-btn" onClick={() => handleOpenForm()}>+ Add Ad</button>
      </div>

      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead >
            <tr>
              <th>Preview</th>
              <th>Text</th>
              <th>Target Role</th>
              <th className="status-th">Status</th>
              <th>Actions</th>
            </tr>
          </thead >
          <tbody >
            {ads.map(ad => (
              <tr key={ad._id}>
                <td><img src={ad.imageUrl} alt="ad" className="table-img" /></td>
                <td>{ad.text}</td>
                <td>{ad.targetRole}</td>
                <td className="status-td">
                  <span className={`status-badge ${ad.isActive ? 'active' : 'inactive'}`}>
                    {ad.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td>
                  <button className="edit-btn" onClick={() => handleOpenForm(ad)}>Edit</button>
                  <button className="delete-btn" onClick={() => handleDelete(ad._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table >
      </div >

      {isFormOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>{editingAd ? 'Edit Ad' : 'Add New Ad'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Text</label>
                <input
                  type="text"
                  value={formData.text}
                  onChange={(e) => setFormData({ ...formData, text: e.target.value })}
                  required
                />
              </div >
              <div className="form-group">
                <label>Image URL</label>
                <input
                  type="text"
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  required
                />
              </div >
              <div className="form-group">
                <label>Target Role</label>
                <select
                  value={formData.targetRole}
                  onChange={(e) => setFormData({ ...formData, targetRole: e.target.value as any })}
                  className="form-select"
                >
                  <option value="all">All Users</option>
                  <option value="user">Users Only</option>
                  <option value="admin">Admins Only</option>
                </select>
              </div >
              <div className="form-group">
                <label>
                  <input
                    type="checkbox"
                    checked={formData.isActive}
                    onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                  />
                  Active
                </label>
              </div >
              <div className="modal-actions">
                <button type="button" className="cancel-btn" onClick={handleCloseForm}>Cancel</button>
                <button type="submit" className="submit-btn">
                  {editingAd ? 'Update' : 'Create'}
                </button>
              </div >
            </form>
          </div >
        </div >
      )}
    </div >
  )
}
