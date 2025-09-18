"use client"

import { formatPhoneNumber } from "../../utils/validation"

const ContactDetails = ({ data, updateData, errors = {} }) => {
  const handleChange = (section, field, value) => {
    updateData({
      ...data,
      [section]: {
        ...data[section],
        [field]: value,
      },
    })
  }

  const handlePhoneChange = (section, field, value) => {
    const formattedValue = formatPhoneNumber(value)
    handleChange(section, field, formattedValue)
  }

  return (
    <div className="section">
      <div className="section-header">
        <h2>Contact Details</h2>
        <p>Primary and technical contact details</p>
      </div>

      <div className="contact-section">
        <h3>Primary Contact Information</h3>

        <div className="form-grid">
          <div className={`form-group ${errors.primaryFullName ? "has-error" : ""}`}>
            <label>Full Name *</label>
            <input
              type="text"
              placeholder="Enter full name"
              value={data.primary?.fullName || ""}
              onChange={(e) => handleChange("primary", "fullName", e.target.value)}
            />
            {errors.primaryFullName && <div className="error-message">{errors.primaryFullName}</div>}
          </div>

          <div className={`form-group ${errors.primaryTitle ? "has-error" : ""}`}>
            <label>Title/Role *</label>
            <input
              type="text"
              placeholder="e.g., Practice Manager, Administrator"
              value={data.primary?.title || ""}
              onChange={(e) => handleChange("primary", "title", e.target.value)}
            />
            {errors.primaryTitle && <div className="error-message">{errors.primaryTitle}</div>}
          </div>

          <div className={`form-group ${errors.primaryPhoneNumber ? "has-error" : ""}`}>
            <label>Phone Number *</label>
            <input
              type="tel"
              placeholder="(123) 456-7890"
              value={data.primary?.phoneNumber || ""}
              onChange={(e) => handlePhoneChange("primary", "phoneNumber", e.target.value)}
            />
            {errors.primaryPhoneNumber && <div className="error-message">{errors.primaryPhoneNumber}</div>}
          </div>

          <div className={`form-group ${errors.primaryEmail ? "has-error" : ""}`}>
            <label>Email Address *</label>
            <input
              type="email"
              placeholder="email@example.com"
              value={data.primary?.email || ""}
              onChange={(e) => handleChange("primary", "email", e.target.value)}
            />
            {errors.primaryEmail && <div className="error-message">{errors.primaryEmail}</div>}
          </div>

          <div className="form-group full-width">
            <label>Preferred Contact Method</label>
            <select
              value={data.primary?.preferredContact || "email"}
              onChange={(e) => handleChange("primary", "preferredContact", e.target.value)}
            >
              <option value="email">Email</option>
              <option value="phone">Phone</option>
              <option value="text">Text Message</option>
            </select>
          </div>
        </div>
      </div>

      <div className="contact-section">
        <h3>Technical Contact (Optional)</h3>

        <div className="form-grid">
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter full name"
              value={data.technical?.fullName || ""}
              onChange={(e) => handleChange("technical", "fullName", e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Role/Title</label>
            <input
              type="text"
              placeholder="e.g., IT Manager, System Administrator"
              value={data.technical?.title || ""}
              onChange={(e) => handleChange("technical", "title", e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              placeholder="(123) 456-7890"
              value={data.technical?.phoneNumber || ""}
              onChange={(e) => handlePhoneChange("technical", "phoneNumber", e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="tech@example.com"
              value={data.technical?.email || ""}
              onChange={(e) => handleChange("technical", "email", e.target.value)}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactDetails
