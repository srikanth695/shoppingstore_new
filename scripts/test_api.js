import axios from 'axios'
import fs from 'fs'

const API_URL = 'http://localhost:5000'

async function runTests() {
  const cookieJar = [] // In a real test we'd use something like tough-cookie

  try {
    console.log('--- Test 1: RBAC - Non-admin creating product ---')
    // 1. Login as regular user
    const loginRes = await axios.post(`${API_URL}/auth/login`, {
      email: 'test@example.com',
      password: 'password123'
    }, { withCredentials: true })

    // The cookie is set by the server. In axios, we might need to manually handle it if not using a session.
    // But since we are running this script, we can's easily capture the cookie from the response headers.
    const setCookie = loginRes.headers['set-cookie']
    console.log('Login successful. Cookies:', setCookie)

    // 2. Try to create product
    try {
      const prodRes = await axios.post(`${API_URL}/products`, {
        name: 'Forbidden Product',
        description: 'Should fail',
        price: 10,
        stock: 5,
        image: 'test.jpg'
      }, {
        headers: { Cookie: setCookie.join('; ') }
      })
      console.log('Unexpected success:', prodRes.status)
    } catch (err) {
      console.log('Expected failure:', err.response.status, err.response.data)
      if (err.response.status !== 403) {
        throw new Error(`Expected 403, got ${err.response.status}`)
      }
    }

    console.log('\n--- Test 2: RBAC - Admin creating product ---')
    // 1. Login as admin
    const adminLoginRes = await axios.post(`${API_URL}/auth/login`, {
      email: 'admin@example.com',
      password: 'adminpassword123'
    }, { withCredentials: true })

    const adminCookies = adminLoginRes.headers['set-cookie']
    console.log('Admin login successful.')

    // 2. Try to create product
    const adminProdRes = await axios.post(`${API_URL}/products`, {
      name: 'Admin Product',
      description: 'Should succeed',
      price: 20,
      stock: 10,
      image: 'admin.jpg'
    }, {
      headers: { Cookie: adminCookies.join('; ') }
    })
    console.log('Admin creation successful:', adminProdRes.status, adminProdRes.data)
    if (adminProdRes.status !== 201) {
      throw new Error(`Expected 201, got ${adminProdRes.status}`)
    }

    console.log('\n--- Test 3: Error Handling - Not Found ---')
    try {
      await axios.get(`${API_URL}/products/invalid_id`, {
        headers: { Cookie: adminCookies.join('; ') }
      })
    } catch (err) {
      console.log('Expected 404:', err.response.status, err.response.data)
      if (err.response.status !== 404) {
        throw new Error(`Expected 404, got ${err.response.status}`)
      }
    }

    console.log('\n--- Test 4: Error Handling - Validation ---')
    try {
      await axios.post(`${API_URL}/products`, {
        name: '', // Invalid
        price: 10
      }, {
        headers: { Cookie: adminCookies.join('; ') }
      })
    } catch (err) {
      console.log('Expected 400:', err.response.status, err.response.data)
      if (err.response.status !== 400) {
        throw new Error(`Expected 400, got ${err.response.status}`)
      }
    }

    console.log('\n✅ All manual tests passed!')
  } catch (error) {
    console.error('\n❌ Test suite failed!')
    console.error(error)
    process.exit(1)
  }
}

runTests()
