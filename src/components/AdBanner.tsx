import React, { useEffect, useState } from 'react'
import { useAuthStore } from '../store/authStore'
import '../styles/ad-banner.css'

interface Ad {
  _id: string
  text: string
  imageUrl: string
  isActive: boolean
  targetRole: string
}

export default function AdBanner() {
  const { user } = useAuthStore()
  const [ads, setAds] = useState<Ad[]>([])

  useEffect(() => {
    const fetchAds = async () => {
      try {
        const response = await fetch('/api/ads', {
          credentials: 'include'
        })
        const data = await response.json()
        setAds(Array.isArray(data) ? data : [])
      } catch (error) {
        console.error('Failed to fetch ads:', error)
      }
    }
    fetchAds()
  }, [])

  if (ads.length === 0) return null

  // For simplicity, we show the first active ad.
  // In a real app, we might want to cycle through them or show a carousel.
  const ad = ads[0]

  return (
    <div className="ad-banner">
      <div className="ad-banner-content">
        <img src={ad.imageUrl} alt="Advertisement" className="ad-banner-img" />
        <div className="ad-banner-text">
          <p>{ad.text}</p>
        </div>
      </div>
    </div>
  )
}
