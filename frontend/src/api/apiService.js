// API Service for Backend Integration
const API_BASE_URL = 'http://localhost:5000/api'; // Change this to your backend URL

// Auth token management
const getAuthToken = () => {
  return localStorage.getItem('authToken');
};

const setAuthHeaders = () => {
  const token = getAuthToken();
  return {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` })
  };
};

// API Service Class
class ApiService {
  // Bus Operations
  static async getBuses() {
    try {
      const response = await fetch(`${API_BASE_URL}/bus`, {
        method: 'GET',
        headers: setAuthHeaders()
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching buses:', error);
      throw error;
    }
  }

  // Get Available Buses (for search)
  static async getAvailableBuses(searchParams = {}) {
    try {
      const queryParams = new URLSearchParams();
      
      // Add search parameters if provided
      Object.keys(searchParams).forEach(key => {
        if (searchParams[key]) {
          queryParams.append(key, searchParams[key]);
        }
      });

      const url = `${API_BASE_URL}/available-buses${queryParams.toString() ? '?' + queryParams.toString() : ''}`;
      
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching available buses:', error);
      throw error;
    }
  }

  // Ticket Operations
  static async bookSeat(bookingData) {
    try {
      const response = await fetch(`${API_BASE_URL}/book-seat`, {
        method: 'POST',
        headers: setAuthHeaders(),
        body: JSON.stringify(bookingData)
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error booking seat:', error);
      throw error;
    }
  }

  static async cancelSeat(ticketId) {
    try {
      const response = await fetch(`${API_BASE_URL}/cancel-seat/${ticketId}`, {
        method: 'PATCH',
        headers: setAuthHeaders()
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error cancelling seat:', error);
      throw error;
    }
  }

  static async getBookedSeats(scheduleId) {
    try {
      const response = await fetch(`${API_BASE_URL}/booked-seats/${scheduleId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching booked seats:', error);
      throw error;
    }
  }

  // Admin Operations
  static async createBus(busData) {
    try {
      const response = await fetch(`${API_BASE_URL}/bus`, {
        method: 'POST',
        headers: setAuthHeaders(),
        body: JSON.stringify(busData)
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error creating bus:', error);
      throw error;
    }
  }

  // Operator Operations
  static async assignBusToSchedule(scheduleData) {
    try {
      const response = await fetch(`${API_BASE_URL}/schedule`, {
        method: 'POST',
        headers: setAuthHeaders(),
        body: JSON.stringify(scheduleData)
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error assigning bus to schedule:', error);
      throw error;
    }
  }
}

export default ApiService;