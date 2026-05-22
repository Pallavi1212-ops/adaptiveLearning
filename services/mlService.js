/* ML Service for emotion detection API calls */

const ML_API_BASE_URL = 'http://localhost:5000/api'

// Send image to ML API for emotion detection
export const detectEmotion = async (imageData) => {
  try {
    const response = await fetch(`${ML_API_BASE_URL}/emotion`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ image: imageData })
    })
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error in detectEmotion:', error)
    throw error
  }
}

// Get emotion history for user
export const getEmotionHistory = async (userId, days = 7) => {
  try {
    const response = await fetch(`${ML_API_BASE_URL}/emotion/history?userId=${userId}&days=${days}`)
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error in getEmotionHistory:', error)
    throw error
  }
}

// Get adaptive content based on emotion
export const getAdaptiveContent = async (emotionData) => {
  try {
    const response = await fetch(`${ML_API_BASE_URL}/content/adaptive`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(emotionData)
    })
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const data = await response.json()
    return data
  } catch (error) {
    console.error('Error in getAdaptiveContent:', error)
    throw error
  }
}