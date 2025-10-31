
import express from 'express'
import nodemailer from 'nodemailer'
import cors from 'cors'

const app = express()
const port = process.env.PORT || 3002

app.use(cors())
app.use(express.json())

// Configure transporter using environment variables for safety
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.SMTP_USER || 'your-email@gmail.com',
    pass: process.env.SMTP_PASS || 'your-password'
  }
})

app.post('/send-accounting-email', (req, res) => {
  const { companyName, representativeName, email, phone, description } = req.body

  const mailOptions = {
    from: process.env.SMTP_FROM || 'your-email@gmail.com',
    to: process.env.ACCOUNTING_TO || 'accounting-email@example.com',
    subject: 'New Accounting Form Submission',
    text: `Company Name: ${companyName}\nRepresentative Name: ${representativeName}\nEmail: ${email}\nPhone: ${phone}\nDescription: ${description}`
  }

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      return res.status(500).send(error.toString())
    }
    res.status(200).send('Email sent: ' + info.response)
  })
})

app.post('/send-amazon-email', (req, res) => {
  const { sellerName, storeName, email, phone, serviceType } = req.body

  const mailOptions = {
    from: process.env.SMTP_FROM || 'your-email@gmail.com',
    to: process.env.AMAZON_TO || 'amazon-email@example.com',
    subject: 'New Amazon Form Submission',
    text: `Seller Name: ${sellerName}\nStore Name: ${storeName}\nEmail: ${email}\nPhone: ${phone}\nService Type: ${serviceType}`
  }

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      return res.status(500).send(error.toString())
    }
    res.status(200).send('Email sent: ' + info.response)
  })
})

// --- Simple auth & tickets API (in-memory, for demo) ---
// NOTE: For production, replace with persistent storage and secure auth (JWT / hashed passwords)
const users = [
  { id: 1, username: 'client', password: 'clientpass', role: 'client' },
  { id: 2, username: 'agent', password: 'agentpass', role: 'agent' },
  { id: 3, username: 'admin', password: 'adminpass', role: 'admin' }
]

let ticketId = 1
const tickets = []

app.post('/login', (req, res) => {
  const { username, password } = req.body
  const user = users.find(u => u.username === username && u.password === password)
  if (!user) return res.status(401).json({ message: 'Invalid credentials' })

  // Simple token (not secure) - for demo only
  const token = Buffer.from(`${user.id}:${user.role}`).toString('base64')
  res.json({ user: { id: user.id, username: user.username, role: user.role }, token })
})

// Get tickets (role-aware)
app.get('/tickets', (req, res) => {
  // Allow token or role header for simplicity
  const auth = req.headers.authorization || ''
  let role = req.headers['x-role'] || ''
  if (auth.startsWith('Bearer ')) {
    try {
      const decoded = Buffer.from(auth.replace('Bearer ', ''), 'base64').toString('utf8')
      const parts = decoded.split(':')
      role = parts[1]
    } catch (e) {}
  }

  // Return tickets based on role
  if (role === 'admin') return res.json(tickets)
  if (role === 'agent') return res.json(tickets.filter(t => t.assignee === 'agent'))
  if (role === 'client') return res.json(tickets.filter(t => t.creator === 'client'))

  // Default to empty
  res.json([])
})

app.get('/tickets/:id', (req, res) => {
  const t = tickets.find(tt => tt.id === Number(req.params.id))
  if (!t) return res.status(404).json({ message: 'Ticket not found' })
  res.json(t)
})

app.post('/tickets', (req, res) => {
  const { title, description, creator } = req.body
  if (!title || !creator) return res.status(400).json({ message: 'title and creator required' })
  const newTicket = { id: ticketId++, title, description: description || '', status: 'open', creator, assignee: null, createdAt: new Date().toISOString() }
  tickets.push(newTicket)
  res.status(201).json(newTicket)
})

app.put('/tickets/:id', (req, res) => {
  const { id } = req.params
  const { status, assignee } = req.body
  const t = tickets.find(tt => tt.id === Number(id))
  if (!t) return res.status(404).json({ message: 'Ticket not found' })
  if (status) t.status = status
  if (typeof assignee !== 'undefined') t.assignee = assignee
  res.json(t)
})


app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`)
})

