import React, { useState, useEffect, useRef } from 'react'

const WebcamCapture = ({ onEmotionDetected }) => {
  const [isStreaming, setIsStreaming] = useState(false)
  const [error, setError] = useState(null)
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  
  // Initialize webcam
  const startWebcam = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 640, height: 480 }, 
        audio: false 
      })
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        setIsStreaming(true)
        setError(null)
      }
    } catch (err) {
      console.error('Error accessing webcam:', err)
      setError('Failed to access webcam. Please check permissions.')
      setIsStreaming(false)
    }
  }
  
  // Stop webcam
  const stopWebcam = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks()
      tracks.forEach(track => track.stop())
      videoRef.current.srcObject = null
      setIsStreaming(false)
    }
  }
  
  // Capture frame and send to ML API
  const captureFrame = async () => {
    if (!videoRef.current || !canvasRef.current) return
    
    const video = videoRef.current
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    
    // Set canvas dimensions to match video
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    
    // Draw current video frame to canvas
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
    
    // Convert to base64
    const imageData = canvas.toDataURL('image/jpeg', 0.8)
    
    try {
      // Send to ML API (placeholder - will be implemented later)
      const response = await fetch('http://localhost:5000/api/emotion', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ image: imageData })
      })
      
      if (response.ok) {
        const data = await response.json()
        if (onEmotionDetected) {
          onEmotionDetected(data)
        }
      }
    } catch (err) {
      console.error('Error sending frame to ML API:', err)
      if (onEmotionDetected) {
        onEmotionDetected({ error: 'ML API unavailable' })
      }
    }
  }
  
  // Capture frames at regular intervals when streaming
  useEffect(() => {
    let intervalId
    
    if (isStreaming) {
      intervalId = setInterval(captureFrame, 1000) // Capture every second
    }
    
    return () => {
      if (intervalId) {
        clearInterval(intervalId)
      }
    }
  }, [isStreaming])
  
  return (
    <div className="webcam-container">
      <div className="webcam-video-container">
        <video 
          ref={videoRef} 
          autoPlay 
          muted 
          playsInline 
          className="webcam-video"
        />
        <canvas 
          ref={canvasRef} 
          style={{ display: 'none' }} 
        />
      </div>
      
      <div className="webcam-controls">
        {!isStreaming ? (
          <button onClick={startWebcam} className="btn-primary">
            Start Webcam
          </button>
        ) : (
          <button onClick={stopWebcam} className="btn-danger">
            Stop Webcam
          </button>
        )}
      </div>
      
      {error && (
        <div className="webcam-error">
          <p>{error}</p>
        </div>
      )}
    </div>
  )
}

export default WebcamCapture