'use client'

import { useState } from 'react'
import { useAuth } from '@/context/AuthProvider'
import { useRouter } from 'next/navigation'
import Input from '@/components/common/Input'
import Button from '@/components/common/Button'
import LoadingSpinner from '@/components/common/LoadingSpinner'

export default function RegisterForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { register } = useAuth()
  const router = useRouter()

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      setLoading(false)
      return
    }

    const res = await register({
      name: formData.name,
      email: formData.email,
      password: formData.password,
    })

    if (res.ok && res.success) {
      router.push('/profile')
    } else {
      setError(res.message || 'Registration failed. Try a different email.')
    }
    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && <p className="text-red-500 text-center font-medium">{error}</p>}
      <Input label="Name" name="name" value={formData.name} onChange={handleChange} required />
      <Input label="Email" type="email" name="email" value={formData.email} onChange={handleChange} required />
      <Input label="Password" type="password" name="password" value={formData.password} onChange={handleChange} required minLength="6" />
      <Input label="Confirm Password" type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} required />
      <Button type="submit" disabled={loading} className="w-full">
        {loading ? <LoadingSpinner /> : 'Register'}
      </Button>
    </form>
  )
}