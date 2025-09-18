"use client"

const SystemIntegration = ({ data, updateData, errors = {} }) => {
  const handleChange = (field, value) => {
    updateData({
      ...data,
      [field]: value,
    })
  }

  return (
    <div className="section">
      <div className="section-header">
        <h2>System Integration</h2>
        <p>EHR/EMR system integration preferences</p>
      </div>

      <div className="integration-section">
        <div className="section-icon">💻</div>
        <h3>Current EHR/EMR System</h3>

        <div className="form-grid">
          <div className={`form-group ${errors.ehrSystem ? "has-error" : ""}`}>
            <label>EHR/EMR System *</label>
            <select value={data.ehrSystem || ""} onChange={(e) => handleChange("ehrSystem", e.target.value)}>
              <option value="">Select your EHR/EMR system</option>
              <option value="cerner">Cerner</option>
              <option value="epic">Epic</option>
              <option value="allscripts">Allscripts</option>
              <option value="athenahealth">athenahealth</option>
              <option value="nextgen">NextGen</option>
              <option value="eclinicalworks">eClinicalWorks</option>
              <option value="other">Other</option>
            </select>
            {errors.ehrSystem && <div className="error-message">{errors.ehrSystem}</div>}
          </div>

          <div className="form-group">
            <label>Practice Management Software</label>
            <select
              value={data.practiceManagement || ""}
              onChange={(e) => handleChange("practiceManagement", e.target.value)}
            >
              <option value="">Select your practice management software</option>
              <option value="same-as-ehr">Same as EHR</option>
              <option value="kareo">Kareo</option>
              <option value="advancedmd">AdvancedMD</option>
              <option value="drchrono">DrChrono</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>
      </div>

      <div className="integration-section">
        <div className="section-icon">⚡</div>
        <h3>Integration Preferences</h3>

        <div className={`integration-methods ${errors.integrationMethod ? "has-error" : ""}`}>
          <label>Preferred Integration Method *</label>
          {errors.integrationMethod && <div className="error-message">{errors.integrationMethod}</div>}

          <div className="integration-option">
            <input
              type="radio"
              id="api-integration"
              name="integrationMethod"
              value="api"
              checked={data.integrationMethod === "api"}
              onChange={(e) => handleChange("integrationMethod", e.target.value)}
            />
            <label htmlFor="api-integration" className="integration-label">
              <div className="integration-content">
                <h4>API Integration</h4>
                <p>Real-time bidirectional data exchange via secure APIs</p>
              </div>
            </label>
          </div>

          <div className="integration-option">
            <input
              type="radio"
              id="sftp-integration"
              name="integrationMethod"
              value="sftp"
              checked={data.integrationMethod === "sftp"}
              onChange={(e) => handleChange("integrationMethod", e.target.value)}
            />
            <label htmlFor="sftp-integration" className="integration-label">
              <div className="integration-content">
                <h4>SFTP File Transfer</h4>
                <p>Secure file transfer protocol for batch data exchange</p>
              </div>
            </label>
          </div>

          <div className="integration-option">
            <input
              type="radio"
              id="manual-integration"
              name="integrationMethod"
              value="manual"
              checked={data.integrationMethod === "manual"}
              onChange={(e) => handleChange("integrationMethod", e.target.value)}
            />
            <label htmlFor="manual-integration" className="integration-label">
              <div className="integration-content">
                <h4>Manual Upload</h4>
                <p>Manual file uploads through secure web portal</p>
              </div>
            </label>
          </div>

          <div className="integration-option">
            <input
              type="radio"
              id="hl7-integration"
              name="integrationMethod"
              value="hl7"
              checked={data.integrationMethod === "hl7"}
              onChange={(e) => handleChange("integrationMethod", e.target.value)}
            />
            <label htmlFor="hl7-integration" className="integration-label">
              <div className="integration-content">
                <h4>HL7/FHIR</h4>
                <p>Healthcare interoperability standards for data exchange</p>
              </div>
            </label>
          </div>
        </div>
      </div>

      <div className="integration-support">
        <div className="section-icon">🛠️</div>
        <h4>Integration Support</h4>
        <p>
          Our technical team will work with you to ensure seamless integration with your existing systems. We support
          all major EHR/EMR platforms and can accommodate custom integration requirements.
        </p>
      </div>
    </div>
  )
}

export default SystemIntegration
