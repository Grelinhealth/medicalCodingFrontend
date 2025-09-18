"use client"

import { useState } from "react"

const PayerContracts = ({ data, updateData }) => {
  const [newPayer, setNewPayer] = useState("")
  const [newTopPayer, setNewTopPayer] = useState("")

  const commonPayers = [
    "Medicare",
    "Medicaid",
    "Aetna",
    "Anthem",
    "Blue Cross Blue Shield",
    "Cigna",
    "Humana",
    "UnitedHealthcare",
    "Kaiser Permanente",
    "Molina Healthcare",
  ]

  const majorPayers = data.majorPayers || []
  const topPayers = data.topPayers || []
  const hasRiskArrangements = data.hasRiskArrangements || false

  const addMajorPayer = (payerName) => {
    if (payerName && !majorPayers.includes(payerName)) {
      updateData({
        ...data,
        majorPayers: [...majorPayers, payerName],
      })
    }
    setNewPayer("")
  }

  const removeMajorPayer = (payerName) => {
    updateData({
      ...data,
      majorPayers: majorPayers.filter((payer) => payer !== payerName),
    })
  }

  const addTopPayer = () => {
    if (newTopPayer && !topPayers.includes(newTopPayer)) {
      updateData({
        ...data,
        topPayers: [...topPayers, newTopPayer],
      })
    }
    setNewTopPayer("")
  }

  const removeTopPayer = (payerName) => {
    updateData({
      ...data,
      topPayers: topPayers.filter((payer) => payer !== payerName),
    })
  }

  const handleFileUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      updateData({
        ...data,
        feeScheduleFile: file.name,
      })
    }
  }

  return (
    <div className="section">
      <div className="section-header">
        <h2>Payer Contracts</h2>
        <p>Payer contracts and network information</p>
      </div>

      <div className="payer-section">
        <div className="section-icon">💳</div>
        <h3>Major Payers Contracted With</h3>

        <div className="payer-input-section">
          <input
            type="text"
            placeholder="Enter payer name"
            value={newPayer}
            onChange={(e) => setNewPayer(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && addMajorPayer(newPayer)}
          />
          <button className="btn btn-add" onClick={() => addMajorPayer(newPayer)}>
            +
          </button>
        </div>

        <div className="quick-add-section">
          <p>Quick Add Common Payers:</p>
          <div className="payer-buttons">
            {commonPayers.map((payer) => (
              <button
                key={payer}
                className={`payer-btn ${majorPayers.includes(payer) ? "added" : ""}`}
                onClick={() => addMajorPayer(payer)}
                disabled={majorPayers.includes(payer)}
              >
                {payer}
              </button>
            ))}
          </div>
        </div>

        <div className="added-payers">
          <p>Added Payers ({majorPayers.length}):</p>
          {majorPayers.map((payer) => (
            <div key={payer} className="payer-tag">
              {payer}
              <button onClick={() => removeMajorPayer(payer)}>×</button>
            </div>
          ))}
        </div>
      </div>

      <div className="payer-section">
        <h3>Top 5 Most Frequent Payers</h3>

        <div className="payer-input-section">
          <input
            type="text"
            placeholder="Enter top payer name"
            value={newTopPayer}
            onChange={(e) => setNewTopPayer(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && addTopPayer()}
          />
          <button className="btn btn-add" onClick={addTopPayer}>
            +
          </button>
        </div>

        <div className="top-payers-list">
          {topPayers.map((payer, index) => (
            <div key={payer} className="top-payer-item">
              <span>
                {index + 1}. {payer}
              </span>
              <button onClick={() => removeTopPayer(payer)}>×</button>
            </div>
          ))}
        </div>
      </div>

      <div className="payer-section">
        <h3>Risk-Based Arrangements</h3>
        <div className="checkbox-group">
          <input
            type="checkbox"
            id="risk-arrangements"
            checked={hasRiskArrangements}
            onChange={(e) =>
              updateData({
                ...data,
                hasRiskArrangements: e.target.checked,
              })
            }
          />
          <label htmlFor="risk-arrangements">We have capitated or risk-based arrangements with payers</label>
        </div>
      </div>

      <div className="payer-section">
        <div className="section-icon">📄</div>
        <h3>Fee Schedule (Optional)</h3>
        <p>Upload your current fee schedule to help us optimize your revenue cycle management.</p>

        <div className="file-upload-area">
          <div className="upload-icon">📁</div>
          <p>Drag and drop your fee schedule file here, or click to browse</p>
          <input
            type="file"
            accept=".pdf,.xlsx,.xls,.csv"
            onChange={handleFileUpload}
            style={{ display: "none" }}
            id="fee-schedule-upload"
          />
          <label htmlFor="fee-schedule-upload" className="btn btn-secondary">
            Choose File
          </label>
          {data.feeScheduleFile && <p className="uploaded-file">Uploaded: {data.feeScheduleFile}</p>}
        </div>
      </div>
    </div>
  )
}

export default PayerContracts
