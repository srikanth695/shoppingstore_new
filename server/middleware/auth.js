import jwt from 'jsonwebtoken'

function getJwtSecret() {
  const secret = process.env.JWT_SECRET
  if (!secret) {
    throw new Error('JWT_SECRET is required')
  }
  return secret
}

export const verifyToken = (req, res, next) => {
  let token = req.cookies?.token

  if (!token && req.headers.authorization) {
    const parts = req.headers.authorization.split(' ')
    if (parts.length === 2 && parts[0] === 'Bearer') {
      token = parts[1]
    }
  }

  if (!token) {
    return res.status(401).json({ error: 'No token provided' })
  }

  try {
    const decoded = jwt.verify(token, getJwtSecret())
    req.user = decoded
    next()
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' })
  }
}

export const generateToken = (user) => {
  return jwt.sign({ userId: user._id, role: user.role }, getJwtSecret(), { expiresIn: '24h' })
}

export const isAdmin = (req, res, next) => {
  console.log('isAdmin check - req.user:', req.user)
  if (req.user && req.user.role === 'admin') {
    next()
  } else {
    res.status(403).json({ error: 'Access denied. Admins only.' })
  }
}
