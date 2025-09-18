const ProgressBar = ({ currentSection, totalSections }) => {
  const progress = (currentSection / totalSections) * 100

  return (
    <div className="progress-container">
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>
      <span className="progress-text">
        Step {currentSection} of {totalSections}
      </span>
    </div>
  )
}

export default ProgressBar
