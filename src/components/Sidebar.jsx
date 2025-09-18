"use client"

const Sidebar = ({ sections, currentSection, setCurrentSection, isOpen, closeSidebar }) => {
  const handleSectionClick = (sectionId) => {
    setCurrentSection(sectionId)
    closeSidebar()
  }

  return (
    <div className={`sidebar ${isOpen ? "open" : ""}`}>
      <div className="sidebar-header">
        <h2>Provider Onboarding</h2>
        <button className="close-sidebar" onClick={closeSidebar}>
          ×
        </button>
      </div>

      <nav className="sidebar-nav">
        {sections.map((section) => (
          <div
            key={section.id}
            className={`nav-item ${currentSection === section.id ? "active" : ""}`}
            onClick={() => handleSectionClick(section.id)}
          >
            <span className="nav-number">{section.id}</span>
            <span className="nav-title">{section.title}</span>
          </div>
        ))}
      </nav>
    </div>
  )
}

export default Sidebar
