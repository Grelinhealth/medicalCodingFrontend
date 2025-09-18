export const validateSection = (sectionKey, data) => {
  const errors = {}

  switch (sectionKey) {
    case "organizationInfo":
      if (!data.facilityName?.trim()) {
        errors.facilityName = "Facility name is required"
      }
      if (!data.facilityType) {
        errors.facilityType = "Facility type is required"
      }
      if (!data.taxId?.trim()) {
        errors.taxId = "Tax ID is required"
      }
      if (!data.npiNumber?.trim()) {
        errors.npiNumber = "NPI number is required"
      }
      if (!data.streetAddress?.trim()) {
        errors.streetAddress = "Street address is required"
      }
      if (!data.city?.trim()) {
        errors.city = "City is required"
      }
      if (!data.state) {
        errors.state = "State is required"
      }
      if (!data.zipCode?.trim()) {
        errors.zipCode = "ZIP code is required"
      }
      if (!data.phoneNumber?.trim()) {
        errors.phoneNumber = "Phone number is required"
      }
      break

    case "contactDetails":
      if (!data.primary?.fullName?.trim()) {
        errors.primaryFullName = "Primary contact name is required"
      }
      if (!data.primary?.title?.trim()) {
        errors.primaryTitle = "Primary contact title is required"
      }
      if (!data.primary?.phoneNumber?.trim()) {
        errors.primaryPhoneNumber = "Primary contact phone is required"
      }
      if (!data.primary?.email?.trim()) {
        errors.primaryEmail = "Primary contact email is required"
      } else if (!/\S+@\S+\.\S+/.test(data.primary.email)) {
        errors.primaryEmail = "Please enter a valid email address"
      }
      break

    case "servicesRequired":
      if (!data || data.length === 0) {
        errors.services = "Please select at least one service"
      }
      break

    case "systemIntegration":
      if (!data.ehrSystem) {
        errors.ehrSystem = "EHR/EMR system selection is required"
      }
      if (!data.integrationMethod) {
        errors.integrationMethod = "Integration method is required"
      }
      break

    case "compliance":
      if (!data.hipaaCompliance) {
        errors.hipaaCompliance = "HIPAA compliance confirmation is required"
      }
      if (!data.dataAccess) {
        errors.dataAccess = "Data access authorization is required"
      }
      if (!data.termsAcceptance) {
        errors.termsAcceptance = "Terms acceptance is required"
      }
      break

    case "signature":
      if (!data.signatureName?.trim()) {
        errors.signatureName = "Full name is required"
      }
      if (!data.signatureTitle?.trim()) {
        errors.signatureTitle = "Title/Position is required"
      }
      if (!data.signature) {
        errors.signature = "Digital signature is required"
      }
      break

    default:
      break
  }

  return errors
}

export const formatPhoneNumber = (value) => {
  if (!value) return value

  const phoneNumber = value.replace(/[^\d]/g, "")

  if (phoneNumber.length < 4) return phoneNumber
  if (phoneNumber.length < 7) {
    return `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(3)}`
  }
  return `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(3, 6)}-${phoneNumber.slice(6, 10)}`
}

export const formatTaxId = (value) => {
  if (!value) return value

  const digits = value.replace(/[^\d]/g, "")

  if (digits.length < 3) return digits
  return `${digits.slice(0, 2)}-${digits.slice(2, 9)}`
}
