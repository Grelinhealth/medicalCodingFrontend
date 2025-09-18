"use client"

const Compliance = ({ data, updateData, errors = {} }) => {
  const handleCheckboxChange = (field, checked) => {
    updateData({
      ...data,
      [field]: checked,
    })
  }

  return (
    <div className="section">
      <div className="section-header">
        <h2>Compliance</h2>
        <p>HIPAA compliance and consent forms</p>
      </div>

      <div className="compliance-section">
        <div className="section-icon">🔒</div>
        <h3>HIPAA Compliance Confirmation</h3>

        <div className={`compliance-item ${errors.hipaaCompliance ? "has-error" : ""}`}>
          <input
            type="checkbox"
            id="hipaa-compliance"
            checked={data.hipaaCompliance || false}
            onChange={(e) => handleCheckboxChange("hipaaCompliance", e.target.checked)}
          />
          <label htmlFor="hipaa-compliance">
            <strong>HIPAA Compliance Confirmation *</strong>
            <p>
              I confirm that this facility complies with HIPAA (Health Insurance Portability and Accountability Act) and
              maintains appropriate data security standards for protected health information (PHI).
            </p>
          </label>
          {errors.hipaaCompliance && <div className="error-message">{errors.hipaaCompliance}</div>}
        </div>
      </div>

      <div className="compliance-section">
        <div className="section-icon">📋</div>
        <h3>Data Access Authorization</h3>

        <div className={`compliance-item ${errors.dataAccess ? "has-error" : ""}`}>
          <input
            type="checkbox"
            id="data-access"
            checked={data.dataAccess || false}
            onChange={(e) => handleCheckboxChange("dataAccess", e.target.checked)}
          />
          <label htmlFor="data-access">
            <strong>Data Access Authorization *</strong>
            <p>
              I authorize Grelin Health to access EHR/Claims data for processing, coding, and revenue cycle management
              purposes. All data will be handled in accordance with HIPAA regulations and our Business Associate
              Agreement (BAA).
            </p>
          </label>
          {errors.dataAccess && <div className="error-message">{errors.dataAccess}</div>}
        </div>
      </div>

      <div className="compliance-section">
        <div className="section-icon">📄</div>
        <h3>Terms of Service and Business Associate Agreement</h3>

        <div className={`compliance-item ${errors.termsAcceptance ? "has-error" : ""}`}>
          <input
            type="checkbox"
            id="terms-acceptance"
            checked={data.termsAcceptance || false}
            onChange={(e) => handleCheckboxChange("termsAcceptance", e.target.checked)}
          />
          <label htmlFor="terms-acceptance">
            <strong>Terms of Service and BAA Acceptance *</strong>
            <p>
              I understand and accept the{" "}
              <a href="#" className="compliance-link">
                Terms of Service
              </a>{" "}
              and{" "}
              <a href="#" className="compliance-link">
                Business Associate Agreement (BAA)
              </a>
              . I acknowledge that all information will be kept confidential and secure.
            </p>
          </label>
          {errors.termsAcceptance && <div className="error-message">{errors.termsAcceptance}</div>}
        </div>
      </div>

      <div className="compliance-info">
        <div className="section-icon">🛡️</div>
        <h4>Security & Privacy Commitment</h4>
        <p>
          Grelin Health is committed to maintaining the highest standards of data security and privacy. We employ
          enterprise-grade encryption, secure data centers, and comprehensive audit trails to protect your sensitive
          healthcare information.
        </p>
      </div>

      <div className="compliance-warning">
        <div className="section-icon">⚠️</div>
        <h4>Required Confirmations</h4>
        <p>
          All compliance confirmations are required to proceed with the onboarding process. Please review and accept all
          terms above.
        </p>
      </div>
    </div>
  )
}

export default Compliance
