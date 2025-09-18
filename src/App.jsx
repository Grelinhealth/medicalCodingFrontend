"use client"

import { useState, useEffect } from "react"
import "./App.css"
import Sidebar from "./components/Sidebar"
import OrganizationInfo from "./components/sections/OrganizationInfo"
import ContactDetails from "./components/sections/ContactDetails"
import ServicesRequired from "./components/sections/ServicesRequired"
import ProviderDetails from "./components/sections/ProviderDetails"
import SystemIntegration from "./components/sections/SystemIntegration"
import PayerContracts from "./components/sections/PayerContracts"
import Compliance from "./components/sections/Compliance"
import Signature from "./components/sections/Signature"
import ProgressBar from "./components/ProgressBar"
import { validateSection } from "./utils/validation"

const App = () => {
  const [currentSection, setCurrentSection] = useState(1)
  const [formData, setFormData] = useState({
    organizationInfo: {},
    contactDetails: {},
    servicesRequired: [],
    providerDetails: [],
    systemIntegration: {},
    payerContracts: {},
    compliance: {},
    signature: {},
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState({})
  const [apiBaseUrl, setApiBaseUrl] = useState("http://localhost:8080/api/v1")
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    if (process.env.NODE_ENV === "production") {
      setApiBaseUrl("/api")
    }
  }, [])

  const sections = [
    { id: 1, title: "Organization Info", component: OrganizationInfo },
    { id: 2, title: "Contact Details", component: ContactDetails },
    { id: 3, title: "Services Required", component: ServicesRequired },
    { id: 4, title: "Provider Details", component: ProviderDetails },
    { id: 5, title: "System Integration", component: SystemIntegration },
    { id: 6, title: "Payer Contracts", component: PayerContracts },
    { id: 7, title: "Compliance", component: Compliance },
    { id: 8, title: "Signature", component: Signature },
  ]

  const updateFormData = (section, data) => {
    setFormData((prev) => ({
      ...prev,
      [section]: data,
    }))

    if (errors[section]) {
      setErrors((prev) => ({
        ...prev,
        [section]: null,
      }))
    }
  }

  const validateCurrentSection = () => {
    const currentSectionKey = Object.keys(formData)[currentSection - 1]
    const currentSectionData = formData[currentSectionKey]

    const sectionErrors = validateSection(currentSectionKey, currentSectionData)

    if (Object.keys(sectionErrors).length > 0) {
      setErrors((prev) => ({
        ...prev,
        [currentSectionKey]: sectionErrors,
      }))
      return false
    }

    return true
  }

  const nextSection = () => {
    if (currentSection < 8) {
      if (validateCurrentSection()) {
        setCurrentSection(currentSection + 1)
        window.scrollTo(0, 0)
      }
    }
  }

  const prevSection = () => {
    if (currentSection > 1) {
      setCurrentSection(currentSection - 1)
      window.scrollTo(0, 0)
    }
  }

  const submitApplication = async () => {
    if (!validateCurrentSection()) {
      return
    }

    setIsSubmitting(true)
    try {
      const response = await fetch(`${apiBaseUrl}/provider/onboarding`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (response.ok) {
        alert(`Application submitted successfully!`)
      } else {
        throw new Error(result.message || "Failed to submit application")
      }
    } catch (error) {
      console.error("Error submitting application:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const CurrentSectionComponent = sections[currentSection - 1].component

  return (
    <div className="app">
      <div className="mobile-menu-toggle" onClick={toggleMobileMenu}>
        <span className="menu-icon">☰</span>
      </div>

      <Sidebar
        sections={sections}
        currentSection={currentSection}
        setCurrentSection={setCurrentSection}
        isOpen={isMobileMenuOpen}
        closeSidebar={() => setIsMobileMenuOpen(false)}
      />

      <div className="main-content">
        <ProgressBar currentSection={currentSection} totalSections={8} />

        <div className="section-container">
          <CurrentSectionComponent
            data={formData[Object.keys(formData)[currentSection - 1]]}
            updateData={(data) => updateFormData(Object.keys(formData)[currentSection - 1], data)}
            errors={errors[Object.keys(formData)[currentSection - 1]] || {}}
          />
        </div>

        <div className="navigation-buttons">
          {currentSection > 1 && (
            <button className="btn btn-secondary" onClick={prevSection}>
              Previous
            </button>
          )}

          {currentSection < 8 ? (
            <button className="btn btn-primary" onClick={nextSection}>
              Next
            </button>
          ) : (
            <button className="btn btn-submit" onClick={submitApplication} disabled={isSubmitting}>
              {isSubmitting ? "Submitting..." : "Submit Application"}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
