import { useEffect, useRef, useState } from "react"

export default function LearningPage() {

  const videoRef = useRef(null)

  const [emotion, setEmotion] = useState("Waiting...")
  const [stream, setStream] = useState(null)

  // Domain (subject learning path)
  const [domain, setDomain] = useState("React Basics")

  /* ================= START WEBCAM ================= */

  const startWebcam = async () => {
    try {

      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: true
      })

      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream
      }

      setStream(mediaStream)

      // Simulated AI emotion detection
      const emotions = [
        "Focused",
        "Confused",
        "Bored",
        "Sleepy",
        "Not Interested",
        "Happy"
      ]

      const randomEmotion =
        emotions[Math.floor(Math.random() * emotions.length)]

      setEmotion(randomEmotion)

    } catch (error) {
      alert("Webcam access denied")
    }
  }

  /* ================= STOP WEBCAM ================= */

  const stopWebcam = () => {

    if (stream) {

      stream.getTracks().forEach(track => track.stop())

      videoRef.current.srcObject = null

      setEmotion("Stopped")
    }
  }

  /* ================= CLEANUP ================= */

  useEffect(() => {

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop())
      }
    }

  }, [stream])

  /* ================= UI ================= */

  return (
    <div style={styles.pageContainer}>

      <h1 style={styles.heading}>
        🎓 Adaptive Learning System
      </h1>

      <div style={styles.learningContent}>

        {/* ================= WEBCAM SECTION ================= */}

        <div style={styles.sectionCard}>

          <h2>📷 Webcam Emotion Detection</h2>

          <video
            ref={videoRef}
            autoPlay
            muted
            style={styles.videoBox}
          />

          <div>

            <button style={styles.button} onClick={startWebcam}>
              Start Webcam
            </button>

            <button style={styles.stopButton} onClick={stopWebcam}>
              Stop Webcam
            </button>

          </div>

        </div>

        {/* ================= CONTENT SECTION ================= */}

        <div style={styles.sectionCard}>

          <h2>🧠 AI Learning Engine</h2>

          {/* Emotion Display */}
          <div style={styles.emotionBox}>
            <h3>Detected Emotion:</h3>
            <p style={styles.emotionText}>{emotion}</p>
          </div>

          {/* ================= ADAPTIVE CONTENT ================= */}

          <div style={styles.contentBox}>

            {/* CONFUSED */}
            {emotion === "Confused" && (
              <div>
                <h3>😕 Confused Mode</h3>
                <p>Simple explanations and step-by-step learning activated.</p>
              </div>
            )}

            {/* BORED */}
            {emotion === "Bored" && (
              <div>
                <h3>😐 Bored Mode</h3>
                <p>Switching to quizzes, animations, and interactive content.</p>
              </div>
            )}

            {/* SLEEPY */}
            {emotion === "Sleepy" && (
              <div>
                <h3>😴 Sleepy Mode</h3>
                <p>Suggesting break and light revision videos.</p>
              </div>
            )}

            {/* NOT INTERESTED (MOTIVATION SYSTEM) */}
            {emotion === "Not Interested" && (
              <div>

                <h3>⚡ Motivation Mode Activated</h3>

                <p>
                  Don’t worry! Let’s boost your energy 🚀
                </p>

                <div style={styles.motivationBox}>

                  <h4>💡 Motivation Tips:</h4>

                  <ul>
                    <li>🎯 Small steps lead to big success</li>
                    <li>🔥 Try a 5-minute challenge</li>
                    <li>🏆 Earn points while learning</li>
                    <li>📚 Switch to visual learning</li>
                  </ul>

                  <button
                    style={styles.greenButton}
                    onClick={() => setEmotion("Focused")}
                  >
                    Start Motivation Mode 🎯
                  </button>

                </div>

              </div>
            )}

            {/* HAPPY */}
            {emotion === "Happy" && (
              <div>
                <h3>😊 Happy Mode</h3>
                <p>Continuing advanced learning and challenges.</p>
              </div>
            )}

            {/* FOCUSED + INTERESTED (DOMAIN LEARNING ENGINE) */}
            {(emotion === "Focused" || emotion === "Happy" || emotion === "Interested") && (
              <div>

                <h3>📚 Active Learning Domain: {domain}</h3>

                <p>Great focus! Starting structured learning path...</p>

                <div style={styles.domainBox}>

                  <h4>🚀 Current Module:</h4>

                  <ul>
                    <li>✔ Introduction to {domain}</li>
                    <li>✔ Core Concepts</li>
                    <li>✔ Practical Examples</li>
                    <li>✔ Mini Project</li>
                  </ul>

                  <h4>🎯 Next Step:</h4>

                  <p>
                    Continue step-by-step learning. Difficulty increases automatically.
                  </p>

                  <button
                    style={styles.button}
                    onClick={() => setDomain("Advanced React Concepts")}
                  >
                    Switch to Advanced Mode 🚀
                  </button>

                </div>

              </div>
            )}

            {/* DEFAULT */}
            {!["Focused", "Confused", "Bored", "Sleepy", "Not Interested", "Happy"].includes(emotion) && (
              <p>Start webcam to begin AI emotion detection.</p>
            )}

          </div>

        </div>

      </div>

    </div>
  )
}

/* ================= STYLES ================= */

const styles = {

  pageContainer: {
    padding: "40px",
    textAlign: "center",
    backgroundColor: "#f4f7fc",
    minHeight: "100vh"
  },

  heading: {
    color: "#1e3a8a"
  },

  learningContent: {
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    flexWrap: "wrap",
    marginTop: "30px"
  },

  sectionCard: {
    width: "450px",
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0px 0px 10px rgba(0,0,0,0.1)"
  },

  videoBox: {
    width: "100%",
    height: "300px",
    backgroundColor: "black",
    borderRadius: "10px"
  },

  emotionBox: {
    marginTop: "20px",
    padding: "15px",
    backgroundColor: "#dbeafe",
    borderRadius: "10px"
  },

  emotionText: {
    fontSize: "22px",
    fontWeight: "bold",
    color: "#1d4ed8"
  },

  contentBox: {
    marginTop: "20px",
    padding: "20px",
    backgroundColor: "#f9fafb",
    borderRadius: "10px",
    textAlign: "left"
  },

  motivationBox: {
    marginTop: "15px",
    padding: "15px",
    backgroundColor: "#fff3cd",
    borderRadius: "10px"
  },

  domainBox: {
    marginTop: "15px",
    padding: "15px",
    backgroundColor: "#e6fffa",
    borderRadius: "10px"
  },

  button: {
    padding: "10px 20px",
    margin: "10px",
    border: "none",
    borderRadius: "5px",
    backgroundColor: "#2563eb",
    color: "white",
    cursor: "pointer"
  },

  stopButton: {
    padding: "10px 20px",
    margin: "10px",
    border: "none",
    borderRadius: "5px",
    backgroundColor: "red",
    color: "white",
    cursor: "pointer"
  },

  greenButton: {
    marginTop: "10px",
    padding: "10px",
    backgroundColor: "green",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  }

}