"use client"

import { useRef, useState, useEffect } from "react"

const Signature = ({ data, updateData, errors = {} }) => {
  const canvasRef = useRef(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [signatureName, setSignatureName] = useState(data.signatureName || "")
  const [signatureTitle, setSignatureTitle] = useState(data.signatureTitle || "")
  const [signatureDate, setSignatureDate] = useState(data.signatureDate || new Date().toISOString().split("T")[0])
  const [hasDrawn, setHasDrawn] = useState(!!data.signature)

  useEffect(() => {
    // If there's a saved signature, draw it on the canvas
    if (data.signature && canvasRef.current) {
      const img = new Image()
      img.onload = () => {
        const canvas = canvasRef.current
        const ctx = canvas.getContext("2d")
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        ctx.drawImage(img, 0, 0)
      }
      img.src = data.signature
    }
  }, [data.signature])

  const startDrawing = (e) => {
    setIsDrawing(true)
    setHasDrawn(true)

    const canvas = canvasRef.current
    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const ctx = canvas.getContext("2d")
    ctx.beginPath()
    ctx.moveTo(x, y)
  }

  const handleTouchStart = (e) => {
    e.preventDefault()
    setIsDrawing(true)
    setHasDrawn(true)

    const canvas = canvasRef.current
    const rect = canvas.getBoundingClientRect()
    const touch = e.touches[0]
    const x = touch.clientX - rect.left
    const y = touch.clientY - rect.top

    const ctx = canvas.getContext("2d")
    ctx.beginPath()
    ctx.moveTo(x, y)
  }

  const draw = (e) => {
    if (!isDrawing) return

    const canvas = canvasRef.current
    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const ctx = canvas.getContext("2d")
    ctx.lineWidth = 2
    ctx.lineCap = "round"
    ctx.strokeStyle = "#CF9455"
    ctx.lineTo(x, y)
    ctx.stroke()
  }

  const handleTouchMove = (e) => {
    if (!isDrawing) return
    e.preventDefault()

    const canvas = canvasRef.current
    const rect = canvas.getBoundingClientRect()
    const touch = e.touches[0]
    const x = touch.clientX - rect.left
    const y = touch.clientY - rect.top

    const ctx = canvas.getContext("2d")
    ctx.lineWidth = 2
    ctx.lineCap = "round"
    ctx.strokeStyle = "#CF9455"
    ctx.lineTo(x, y)
    ctx.stroke()
  }

  const stopDrawing = () => {
    setIsDrawing(false)
    const canvas = canvasRef.current
    const signatureData = canvas.toDataURL()
    updateData({
      ...data,
      signature: signatureData,
      signatureName,
      signatureTitle,
      signatureDate,
    })
  }

  const handleTouchEnd = () => {
    stopDrawing()
  }

  const clearSignature = () => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    setHasDrawn(false)
    updateData({
      ...data,
      signature: null,
    })
  }

  const handleInputChange = (field, value) => {
    if (field === "signatureName") setSignatureName(value)
    if (field === "signatureTitle") setSignatureTitle(value)
    if (field === "signatureDate") setSignatureDate(value)

    updateData({
      ...data,
      [field]: value,
    })
  }

  return (
    <div className="section">
      <div className="section-header">
        <h2>Signature</h2>
        <p>Digital signature and final confirmation</p>
      </div>

      <div className="signature-section">
        <h3>Authorized Representative Information</h3>

        <div className="form-grid">
          <div className={`form-group ${errors.signatureName ? "has-error" : ""}`}>
            <label>Full Name *</label>
            <input
              type="text"
              placeholder="Enter full name"
              value={signatureName}
              onChange={(e) => handleInputChange("signatureName", e.target.value)}
            />
            {errors.signatureName && <div className="error-message">{errors.signatureName}</div>}
          </div>

          <div className={`form-group ${errors.signatureTitle ? "has-error" : ""}`}>
            <label>Title/Position *</label>
            <input
              type="text"
              placeholder="e.g., Practice Manager, Administrator"
              value={signatureTitle}
              onChange={(e) => handleInputChange("signatureTitle", e.target.value)}
            />
            {errors.signatureTitle && <div className="error-message">{errors.signatureTitle}</div>}
          </div>

          <div className="form-group">
            <label>Date *</label>
            <input
              type="date"
              value={signatureDate}
              onChange={(e) => handleInputChange("signatureDate", e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="signature-section">
        <h3>Digital Signature *</h3>
        <p>
          Please sign below to confirm the accuracy of all information provided and authorize the onboarding process.
        </p>

        <div className={`signature-canvas-container ${errors.signature ? "has-error" : ""}`}>
          <canvas
            ref={canvasRef}
            width={600}
            height={200}
            className="signature-canvas"
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          />
          <div className={`signature-placeholder ${hasDrawn ? "hidden" : ""}`}>Sign here</div>
          {errors.signature && <div className="error-message">{errors.signature}</div>}
        </div>

        <button className="btn btn-secondary" onClick={clearSignature}>
          Clear Signature
        </button>
      </div>

      <div className="final-confirmation">
        <div className="confirmation-box">
          <h4>Final Confirmation</h4>
          <p>By signing above, I confirm that:</p>
          <ul>
            <li>All information provided in this application is accurate and complete</li>
            <li>I have the authority to enter into this agreement on behalf of the organization</li>
            <li>I agree to all terms and conditions outlined in the compliance section</li>
            <li>I authorize Grelin Health to begin the onboarding process</li>
          </ul>
        </div>
      </div>

      <div className="submission-notice">
        <div className="section-icon">📋</div>
        <h4>Ready to Submit</h4>
        <p>
          Once you click "Submit Application", your information will be securely transmitted and an Application ID will
          be generated for tracking purposes.
        </p>
      </div>
    </div>
  )
}

export default Signature
