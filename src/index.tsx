import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { serveStatic } from 'hono/cloudflare-workers'
import { homePage } from './pages/home'
import { listingsPage } from './pages/listings'
import { tenantLoginPage, tenantPortalPage } from './pages/tenant'
import { adminDashboardPage } from './pages/admin'
import { paymentHistoryPage } from './pages/payments'
import { bookingPage } from './pages/booking'

const app = new Hono()

app.use('/api/*', cors())
app.use('/static/*', serveStatic({ root: './public' }))

// Public Routes
app.get('/', (c) => c.html(homePage()))
app.get('/listings', (c) => c.html(listingsPage()))
app.get('/tenant/login', (c) => c.html(tenantLoginPage()))
app.get('/tenant/portal', (c) => c.html(tenantPortalPage()))
app.get('/tenant/payments', (c) => c.html(paymentHistoryPage()))
app.get('/admin', (c) => c.html(adminDashboardPage()))
app.get('/booking/:id', (c) => c.html(bookingPage(c.req.param('id'))))

// API Routes (Mock Data)
app.get('/api/listings', (c) => {
  return c.json({
    success: true,
    data: mockListings
  })
})

app.get('/api/stats', (c) => {
  return c.json({
    totalProperties: 124,
    occupied: 98,
    vacant: 26,
    revenue: 284500,
    pendingTickets: 7,
    newTenants: 4
  })
})

app.post('/api/booking', async (c) => {
  const body = await c.req.json()
  return c.json({
    success: true,
    message: 'Booking confirmed!',
    bookingId: 'BK-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
    data: body
  })
})

app.post('/api/tenant/login', async (c) => {
  const body = await c.req.json()
  if (body.email && body.password) {
    return c.json({ success: true, redirect: '/tenant/portal' })
  }
  return c.json({ success: false, message: 'Invalid credentials' }, 401)
})

app.post('/api/maintenance', async (c) => {
  const body = await c.req.json()
  return c.json({
    success: true,
    ticketId: 'TK-' + Math.random().toString(36).substr(2, 6).toUpperCase(),
    message: 'Ticket raised successfully!'
  })
})

const mockListings = [
  { id: 1, title: 'Modern Studio Apartment', district: 'Downtown Manhattan', state: 'New York', price: 2400, beds: 1, baths: 1, sqft: 520, status: 'available', image: '🏢', amenities: ['WiFi', 'Gym', 'Parking'], floor: 8, rating: 4.8 },
  { id: 2, title: 'Luxury 2BR Penthouse', district: 'Beverly Hills', state: 'California', price: 5800, beds: 2, baths: 2, sqft: 1200, status: 'available', image: '🏙️', amenities: ['Pool', 'Concierge', 'Valet'], floor: 22, rating: 4.9 },
  { id: 3, title: 'Cozy 1BR Urban Flat', district: 'Lincoln Park', state: 'Illinois', price: 1750, beds: 1, baths: 1, sqft: 680, status: 'available', image: '🏠', amenities: ['Laundry', 'WiFi', 'Storage'], floor: 3, rating: 4.5 },
  { id: 4, title: 'Executive Suite', district: 'Midtown', state: 'New York', price: 3200, beds: 2, baths: 2, sqft: 950, status: 'occupied', image: '🏬', amenities: ['Doorman', 'Gym', 'Rooftop'], floor: 14, rating: 4.7 },
  { id: 5, title: 'Garden View Apartment', district: 'Buckhead', state: 'Georgia', price: 1600, beds: 2, baths: 1, sqft: 890, status: 'available', image: '🌿', amenities: ['Garden', 'Parking', 'BBQ'], floor: 2, rating: 4.6 },
  { id: 6, title: 'Smart Tech Loft', district: 'SoMa District', state: 'California', price: 3900, beds: 1, baths: 1, sqft: 750, status: 'available', image: '⚡', amenities: ['Smart Home', 'EV Charging', 'Gym'], floor: 5, rating: 4.8 },
  { id: 7, title: 'Waterfront Condo', district: 'Harbor East', state: 'Maryland', price: 2900, beds: 2, baths: 2, sqft: 1050, status: 'maintenance', image: '🌊', amenities: ['Marina', 'Pool', 'Spa'], floor: 7, rating: 4.7 },
  { id: 8, title: 'Heritage District Flat', district: 'Old Town', state: 'Virginia', price: 1450, beds: 1, baths: 1, sqft: 600, status: 'available', image: '🏛️', amenities: ['Historic', 'Balcony', 'WiFi'], floor: 2, rating: 4.4 },
]

export default app
