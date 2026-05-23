import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'

const JWT_SECRET = process.env.JWT_SECRET

// REGISTER
export const register = async (req, res) => {
  const { firstName, lastName, email, password } = req.body

  try {
    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' })
    }

    const existingUser = await User.findOne({ email })
    if (existingUser) return res.status(400).json({ message: 'Email already exists' })

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await User.create({
      firstName,
      lastName,
      email,
      password: hashedPassword
    })

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' })

    res.status(201).json({
      token,
      user: {
        id: user._id,
        name: `${user.firstName} ${user.lastName}`,
        email: user.email,
        createdAt: user.createdAt
      }
    })
  } catch (err) {
    res.status(500).json({ message: `Server error ${err}` })
  }
}

// LOGIN
export const login = async (req, res) => {
  const { email, password } = req.body

  try {
    const user = await User.findOne({ email })
    if (!user) return res.status(400).json({ message: 'Invalid credentials(email)' })

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials(password)' })

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' })

    res.json({
      token,
      user: {
        id: user._id,
        name: `${user.firstName} ${user.lastName}`,
        email: user.email,
        createdAt: user.createdAt
      }
    })
  } catch (err) {
    res.status(500).json({ message: `Server error${err}` })
  }
}

// GET CURRENT USER (for dashboard refresh)
export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password')
    res.json({
      id: user._id,
      name: `${user.firstName} ${user.lastName}`,
      email: user.email,
      createdAt: user.createdAt
    })
  } catch (err) {
    res.status(500).json({ message: `Server error ${err}` })
  }
}

// UPDATE PROFILE
export const updateProfile = async (req, res) => {
  const { firstName, lastName, email } = req.body

  try {
    const updates = {}
    if (firstName) updates.firstName = firstName
    if (lastName) updates.lastName = lastName
    if (email) updates.email = email

    const user = await User.findByIdAndUpdate(
      req.user.id,
      updates,
      { new: true, runValidators: true }
    ).select('-password')

    res.json({
      message: 'Profile updated',
      user: {
        id: user._id,
        name: `${user.firstName} ${user.lastName}`,
        email: user.email,
        createdAt: user.createdAt
      }
    })
  } catch (err) {
    res.status(500).json({ message: 'Update failed' })
  }
}