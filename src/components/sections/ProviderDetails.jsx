"use client"

import { useState } from "react"

const ProviderDetails = ({ data, updateData }) => {
  const [newProvider, setNewProvider] = useState({
    fullName: "",
    specialty: "",
    npiNumber: "",
    stateLicenseNumber: "",
    boardCertifications: "",
    affiliatedFacility: "",
  })

  const providers = data || []

  const addProvider = () => {
    if (newProvider.fullName && newProvider.specialty && newProvider.npiNumber) {
      const updatedProviders = [...providers, { ...newProvider, id: Date.now() }]
      updateData(updatedProviders)
      setNewProvider({
        fullName: "",
        specialty: "",
        npiNumber: "",
        stateLicenseNumber: "",
        boardCertifications: "",
        affiliatedFacility: "",
      })
    }
  }

  const removeProvider = (id) => {
    const updatedProviders = providers.filter((provider) => provider.id !== id)
    updateData(updatedProviders)
  }

  const handleNewProviderChange = (field, value) => {
    setNewProvider((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  return (
    <div className="section">
      <div className="section-header">
        <h2>Provider Details</h2>
        <p>Add provider information and specialties</p>
      </div>

      <div className="provider-form-section">
        <div className="section-icon">👨‍⚕️</div>
        <h3>Add Provider</h3>

        <div className="form-grid">
          <div className="form-group">
            <label>Full Name *</label>
            <input
              type="text"
              placeholder="Dr. John Smith"
              value={newProvider.fullName}
              onChange={(e) => handleNewProviderChange("fullName", e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Specialty *</label>
            <select
              value={newProvider.specialty}
              onChange={(e) => handleNewProviderChange("specialty", e.target.value)}
            >
              <option value="">Select specialty</option>
              <option value="family-medicine">Family Medicine</option>
              <option value="internal-medicine">Internal Medicine</option>
              <option value="pediatrics">Pediatrics</option>
              <option value="cardiology">Cardiology</option>
              <option value="orthopedics">Orthopedics</option>
              <option value="dermatology">Dermatology</option>
              <option value="psychiatry">Psychiatry</option>
              <option value="emergency-medicine">Emergency Medicine</option>
            </select>
          </div>

          <div className="form-group">
            <label>NPI Number *</label>
            <input
              type="text"
              placeholder="10-digit NPI"
              value={newProvider.npiNumber}
              onChange={(e) => handleNewProviderChange("npiNumber", e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>State License Number</label>
            <input
              type="text"
              placeholder="License number"
              value={newProvider.stateLicenseNumber}
              onChange={(e) => handleNewProviderChange("stateLicenseNumber", e.target.value)}
            />
          </div>

          <div className="form-group full-width">
            <label>Board Certifications</label>
            <input
              type="text"
              placeholder="Board certifications (comma separated)"
              value={newProvider.boardCertifications}
              onChange={(e) => handleNewProviderChange("boardCertifications", e.target.value)}
            />
          </div>

          <div className="form-group full-width">
            <label>Affiliated Facility (if different)</label>
            <input
              type="text"
              placeholder="Facility name"
              value={newProvider.affiliatedFacility}
              onChange={(e) => handleNewProviderChange("affiliatedFacility", e.target.value)}
            />
          </div>
        </div>

        <button className="btn btn-add" onClick={addProvider}>
          + Add Provider
        </button>
      </div>

      <div className="added-providers-section">
        <h3>Added Providers ({providers.length})</h3>

        {providers.length > 0 ? (
          <div className="providers-list">
            {providers.map((provider) => (
              <div key={provider.id} className="provider-card">
                <div className="provider-info">
                  <h4>Provider</h4>
                  <p>{provider.specialty}</p>
                  <p>NPI: {provider.npiNumber}</p>
                </div>
                <button className="btn btn-remove" onClick={() => removeProvider(provider.id)}>
                  🗑️
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-providers">No providers added yet</p>
        )}
      </div>
    </div>
  )
}

export default ProviderDetails
