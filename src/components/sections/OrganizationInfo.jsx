"use client"

import { formatPhoneNumber, formatTaxId } from "../../utils/validation"

const OrganizationInfo = ({ data, updateData, errors = {} }) => {
  const handleChange = (field, value) => {
    updateData({
      ...data,
      [field]: value,
    })
  }

  const handlePhoneChange = (field, value) => {
    const formattedValue = formatPhoneNumber(value)
    handleChange(field, formattedValue)
  }

  const handleTaxIdChange = (value) => {
    const formattedValue = formatTaxId(value)
    handleChange("taxId", formattedValue)
  }

  return (
    <div className="section">
      <div className="section-header">
        <h2>Organization Info</h2>
        <p>Basic facility and organization information</p>
      </div>

      <div className="form-grid">
        <div className={`form-group ${errors.facilityName ? "has-error" : ""}`}>
          <label>Facility Name *</label>
          <input
            type="text"
            placeholder="Enter facility name"
            value={data.facilityName || ""}
            onChange={(e) => handleChange("facilityName", e.target.value)}
          />
          {errors.facilityName && <div className="error-message">{errors.facilityName}</div>}
        </div>

        <div className={`form-group ${errors.facilityType ? "has-error" : ""}`}>
          <label>Facility Type *</label>
          <select value={data.facilityType || ""} onChange={(e) => handleChange("facilityType", e.target.value)}>
            <option value="">Select facility type</option>
            <option value="hospital">Hospital</option>
            <option value="clinic">Clinic</option>
            <option value="practice">Private Practice</option>
            <option value="urgent-care">Urgent Care</option>
            <option value="specialty">Specialty Center</option>
          </select>
          {errors.facilityType && <div className="error-message">{errors.facilityType}</div>}
        </div>

        <div className={`form-group ${errors.taxId ? "has-error" : ""}`}>
          <label>Tax ID / EIN *</label>
          <input
            type="text"
            placeholder="XX-XXXXXXX"
            value={data.taxId || ""}
            onChange={(e) => handleTaxIdChange(e.target.value)}
            maxLength={10}
          />
          {errors.taxId && <div className="error-message">{errors.taxId}</div>}
        </div>

        <div className={`form-group ${errors.npiNumber ? "has-error" : ""}`}>
          <label>NPI Number *</label>
          <input
            type="text"
            placeholder="10-digit NPI number"
            value={data.npiNumber || ""}
            onChange={(e) => handleChange("npiNumber", e.target.value.replace(/[^\d]/g, "").slice(0, 10))}
            maxLength={10}
          />
          {errors.npiNumber && <div className="error-message">{errors.npiNumber}</div>}
        </div>

        <div className="form-group">
          <label>License Number</label>
          <input
            type="text"
            placeholder="License number"
            value={data.licenseNumber || ""}
            onChange={(e) => handleChange("licenseNumber", e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>License State</label>
          <select value={data.licenseState || ""} onChange={(e) => handleChange("licenseState", e.target.value)}>
            <option value="">Select state</option>
            <option value="AL">Alabama</option>
            <option value="AK">Alaska</option>
            <option value="AZ">Arizona</option>
            <option value="AR">Arkansas</option>
            <option value="CA">California</option>
            <option value="CO">Colorado</option>
            <option value="CT">Connecticut</option>
            <option value="DE">Delaware</option>
            <option value="FL">Florida</option>
            <option value="GA">Georgia</option>
            <option value="HI">Hawaii</option>
            <option value="ID">Idaho</option>
            <option value="IL">Illinois</option>
            <option value="IN">Indiana</option>
            <option value="IA">Iowa</option>
            <option value="KS">Kansas</option>
            <option value="KY">Kentucky</option>
            <option value="LA">Louisiana</option>
            <option value="ME">Maine</option>
            <option value="MD">Maryland</option>
            <option value="MA">Massachusetts</option>
            <option value="MI">Michigan</option>
            <option value="MN">Minnesota</option>
            <option value="MS">Mississippi</option>
            <option value="MO">Missouri</option>
            <option value="MT">Montana</option>
            <option value="NE">Nebraska</option>
            <option value="NV">Nevada</option>
            <option value="NH">New Hampshire</option>
            <option value="NJ">New Jersey</option>
            <option value="NM">New Mexico</option>
            <option value="NY">New York</option>
            <option value="NC">North Carolina</option>
            <option value="ND">North Dakota</option>
            <option value="OH">Ohio</option>
            <option value="OK">Oklahoma</option>
            <option value="OR">Oregon</option>
            <option value="PA">Pennsylvania</option>
            <option value="RI">Rhode Island</option>
            <option value="SC">South Carolina</option>
            <option value="SD">South Dakota</option>
            <option value="TN">Tennessee</option>
            <option value="TX">Texas</option>
            <option value="UT">Utah</option>
            <option value="VT">Vermont</option>
            <option value="VA">Virginia</option>
            <option value="WA">Washington</option>
            <option value="WV">West Virginia</option>
            <option value="WI">Wisconsin</option>
            <option value="WY">Wyoming</option>
          </select>
        </div>
      </div>

      <div className="section-divider">
        <h3>Facility Address</h3>
      </div>

      <div className={`form-group full-width ${errors.streetAddress ? "has-error" : ""}`}>
        <label>Street Address *</label>
        <input
          type="text"
          placeholder="Street address"
          value={data.streetAddress || ""}
          onChange={(e) => handleChange("streetAddress", e.target.value)}
        />
        {errors.streetAddress && <div className="error-message">{errors.streetAddress}</div>}
      </div>

      <div className="form-grid">
        <div className={`form-group ${errors.city ? "has-error" : ""}`}>
          <label>City *</label>
          <input
            type="text"
            placeholder="City"
            value={data.city || ""}
            onChange={(e) => handleChange("city", e.target.value)}
          />
          {errors.city && <div className="error-message">{errors.city}</div>}
        </div>

        <div className={`form-group ${errors.state ? "has-error" : ""}`}>
          <label>State *</label>
          <select value={data.state || ""} onChange={(e) => handleChange("state", e.target.value)}>
            <option value="">State</option>
            <option value="AL">Alabama</option>
            <option value="AK">Alaska</option>
            <option value="AZ">Arizona</option>
            <option value="AR">Arkansas</option>
            <option value="CA">California</option>
            <option value="CO">Colorado</option>
            <option value="CT">Connecticut</option>
            <option value="DE">Delaware</option>
            <option value="FL">Florida</option>
            <option value="GA">Georgia</option>
            <option value="HI">Hawaii</option>
            <option value="ID">Idaho</option>
            <option value="IL">Illinois</option>
            <option value="IN">Indiana</option>
            <option value="IA">Iowa</option>
            <option value="KS">Kansas</option>
            <option value="KY">Kentucky</option>
            <option value="LA">Louisiana</option>
            <option value="ME">Maine</option>
            <option value="MD">Maryland</option>
            <option value="MA">Massachusetts</option>
            <option value="MI">Michigan</option>
            <option value="MN">Minnesota</option>
            <option value="MS">Mississippi</option>
            <option value="MO">Missouri</option>
            <option value="MT">Montana</option>
            <option value="NE">Nebraska</option>
            <option value="NV">Nevada</option>
            <option value="NH">New Hampshire</option>
            <option value="NJ">New Jersey</option>
            <option value="NM">New Mexico</option>
            <option value="NY">New York</option>
            <option value="NC">North Carolina</option>
            <option value="ND">North Dakota</option>
            <option value="OH">Ohio</option>
            <option value="OK">Oklahoma</option>
            <option value="OR">Oregon</option>
            <option value="PA">Pennsylvania</option>
            <option value="RI">Rhode Island</option>
            <option value="SC">South Carolina</option>
            <option value="SD">South Dakota</option>
            <option value="TN">Tennessee</option>
            <option value="TX">Texas</option>
            <option value="UT">Utah</option>
            <option value="VT">Vermont</option>
            <option value="VA">Virginia</option>
            <option value="WA">Washington</option>
            <option value="WV">West Virginia</option>
            <option value="WI">Wisconsin</option>
            <option value="WY">Wyoming</option>
          </select>
          {errors.state && <div className="error-message">{errors.state}</div>}
        </div>

        <div className={`form-group ${errors.zipCode ? "has-error" : ""}`}>
          <label>ZIP Code *</label>
          <input
            type="text"
            placeholder="ZIP Code"
            value={data.zipCode || ""}
            onChange={(e) => handleChange("zipCode", e.target.value.replace(/[^\d]/g, "").slice(0, 5))}
            maxLength={5}
          />
          {errors.zipCode && <div className="error-message">{errors.zipCode}</div>}
        </div>

        <div className={`form-group ${errors.phoneNumber ? "has-error" : ""}`}>
          <label>Phone Number *</label>
          <input
            type="tel"
            placeholder="(123) 456-7890"
            value={data.phoneNumber || ""}
            onChange={(e) => handlePhoneChange("phoneNumber", e.target.value)}
          />
          {errors.phoneNumber && <div className="error-message">{errors.phoneNumber}</div>}
        </div>

        <div className="form-group">
          <label>Fax Number</label>
          <input
            type="tel"
            placeholder="(123) 456-7890"
            value={data.faxNumber || ""}
            onChange={(e) => handlePhoneChange("faxNumber", e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Website URL</label>
          <input
            type="url"
            placeholder="https://www.example.com"
            value={data.websiteUrl || ""}
            onChange={(e) => handleChange("websiteUrl", e.target.value)}
          />
        </div>
      </div>
    </div>
  )
}

export default OrganizationInfo
