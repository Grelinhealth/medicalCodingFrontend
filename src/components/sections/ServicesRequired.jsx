"use client"

const ServicesRequired = ({ data, updateData, errors = {} }) => {
  const services = [
    {
      id: "autonomous-coding",
      title: "Autonomous Medical Coding",
      description: "AI-powered automated medical coding with 99%+ accuracy",
      icon: "🤖",
    },
    {
      id: "eligibility-verification",
      title: "Eligibility & Benefits Verification",
      description: "Real-time insurance eligibility and benefits verification",
      icon: "🔍",
    },
    {
      id: "claims-submission",
      title: "Real-Time Claims Submission",
      description: "Automated claims submission with real-time status updates",
      icon: "📋",
    },
    {
      id: "claim-tracking",
      title: "Claim Status Tracking",
      description: "Comprehensive claim tracking and status monitoring",
      icon: "⚡",
    },
    {
      id: "dental-management",
      title: "Dental Management",
      description: "Intelligent dental analysis and automated appeals",
      icon: "🦷",
    },
    {
      id: "reporting-analytics",
      title: "Reporting & Analytics Dashboard",
      description: "Advanced analytics and customizable reporting tools",
      icon: "📊",
    },
    {
      id: "api-integration",
      title: "API Integration",
      description: "Seamless integration with your existing systems",
      icon: "⚡",
    },
    {
      id: "ehr-integration",
      title: "EHR/EMR Integration",
      description: "Direct integration with major EHR/EMR systems",
      icon: "📁",
    },
  ]

  const selectedServices = data || []

  const toggleService = (serviceId) => {
    const updatedServices = selectedServices.includes(serviceId)
      ? selectedServices.filter((id) => id !== serviceId)
      : [...selectedServices, serviceId]

    updateData(updatedServices)
  }

  return (
    <div className="section">
      <div className="section-header">
        <h2>Services Required</h2>
        <p>Select the services you need</p>
      </div>

      <div className="services-header">
        <h3>Select Your Required Services</h3>
        <p>Choose the services that best fit your organization's needs</p>
      </div>

      {errors.services && <div className="error-banner">{errors.services}</div>}

      <div className="services-grid">
        {services.map((service) => (
          <div
            key={service.id}
            className={`service-card ${selectedServices.includes(service.id) ? "selected" : ""}`}
            onClick={() => toggleService(service.id)}
          >
            <div className="service-icon">{service.icon}</div>
            <h4>{service.title}</h4>
            <p>{service.description}</p>
            <div className="service-checkbox">
              <input
                type="checkbox"
                checked={selectedServices.includes(service.id)}
                onChange={() => toggleService(service.id)}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="selected-services-summary">
        <h4>Selected Services ({selectedServices.length})</h4>
        {selectedServices.length > 0 ? (
          <ul>
            {selectedServices.map((serviceId) => {
              const service = services.find((s) => s.id === serviceId)
              return <li key={serviceId}>{service?.title}</li>
            })}
          </ul>
        ) : (
          <p>No services selected</p>
        )}
      </div>
    </div>
  )
}

export default ServicesRequired
