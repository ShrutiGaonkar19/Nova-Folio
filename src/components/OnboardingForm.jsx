function OnboardingForm({ currentStep, totalSteps, selectedTemplate, portfolioData, onChangeField, onNext, onBack }) {
  const handleInputChange = (field) => (event) => {
    onChangeField(field, event.target.value)
  }

  const handleImageChange = (event) => {
    const file = event.target.files && event.target.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChangeField('photoDataUrl', reader.result)
      }
    }
    reader.readAsDataURL(file)
  }

  const stepLabels = {
    1: 'Basic Info',
    2: 'Projects',
    3: 'Skills',
    4: 'Social Links',
    5: 'Photo & Achievements',
  }

  const renderStep = () => {
    if (currentStep === 1) {
      return (
        <div className="form-grid">
          <div className="input-group">
            <label htmlFor="fullName">Full Name</label>
            <input
              id="fullName"
              type="text"
              value={portfolioData.fullName}
              onChange={handleInputChange('fullName')}
              placeholder="e.g. Shruti Sharma"
            />
          </div>
          <div className="input-group">
            <label htmlFor="college">College</label>
            <input
              id="college"
              type="text"
              value={portfolioData.college}
              onChange={handleInputChange('college')}
              placeholder="e.g. XYZ Institute of Technology"
            />
          </div>
          <div className="input-group">
            <label htmlFor="major">Major</label>
            <input
              id="major"
              type="text"
              value={portfolioData.major}
              onChange={handleInputChange('major')}
              placeholder="e.g. Computer Science"
            />
          </div>
          <div className="input-group">
            <label htmlFor="graduationYear">Graduation Year</label>
            <input
              id="graduationYear"
              type="text"
              value={portfolioData.graduationYear}
              onChange={handleInputChange('graduationYear')}
              placeholder="e.g. 2026"
            />
          </div>
        </div>
      )
    }

    if (currentStep === 2) {
      return (
        <div className="form-grid">
          <div className="input-group full-width">
            <label htmlFor="projects">Projects</label>
            <textarea
              id="projects"
              rows={4}
              value={portfolioData.projects}
              onChange={handleInputChange('projects')}
              placeholder="One project per line. You can use: Project Name - short description."
            />
          </div>
          <div className="input-group full-width">
            <label htmlFor="projectLinks">Deployment Links</label>
            <textarea
              id="projectLinks"
              rows={3}
              value={portfolioData.projectLinks}
              onChange={handleInputChange('projectLinks')}
              placeholder="One project URL per line, in the same order as above."
            />
          </div>
        </div>
      )
    }

    if (currentStep === 3) {
      return (
        <div className="form-grid">
          <div className="input-group full-width">
            <label htmlFor="skills">Skills</label>
            <textarea
              id="skills"
              rows={4}
              value={portfolioData.skills}
              onChange={handleInputChange('skills')}
              placeholder="e.g. React, Node.js, Data Structures, UI Design"
            />
          </div>
        </div>
      )
    }

    if (currentStep === 4) {
      return (
        <div className="form-grid">
          <div className="input-group">
            <label htmlFor="linkedin">LinkedIn</label>
            <input
              id="linkedin"
              type="url"
              value={portfolioData.linkedin}
              onChange={handleInputChange('linkedin')}
              placeholder="https://www.linkedin.com/in/username"
            />
          </div>
          <div className="input-group">
            <label htmlFor="github">GitHub</label>
            <input
              id="github"
              type="url"
              value={portfolioData.github}
              onChange={handleInputChange('github')}
              placeholder="https://github.com/username"
            />
          </div>
          <div className="input-group full-width">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={portfolioData.email}
              onChange={handleInputChange('email')}
              placeholder="you@example.com"
            />
          </div>
        </div>
      )
    }

    if (currentStep === 5) {
      return (
        <div className="form-grid">
          <div className="input-group">
            <label htmlFor="photo">Profile Photo</label>
            <input id="photo" type="file" accept="image/*" onChange={handleImageChange} />
            {portfolioData.photoDataUrl && (
              <img
                src={portfolioData.photoDataUrl}
                alt={portfolioData.fullName ? `${portfolioData.fullName} profile` : 'Profile preview'}
                className="photo-preview"
              />
            )}
          </div>
          <div className="input-group full-width">
            <label htmlFor="achievements">Achievements</label>
            <textarea
              id="achievements"
              rows={4}
              value={portfolioData.achievements}
              onChange={handleInputChange('achievements')}
              placeholder="List scholarships, hackathons, awards or leadership roles. One per line."
            />
          </div>
        </div>
      )
    }

    return null
  }

  const currentLabel = stepLabels[currentStep] || ''

  return (
    <main className="onboarding">
      <section className="form-card">
        <p className="step-badge">
          Step {currentStep} of {totalSteps}
          {currentLabel && <>: {currentLabel}</>}
        </p>
        <div className="progress-track">
          <div
            className="progress-bar"
            style={{ width: `${(currentStep / totalSteps) * 100}%` }}
          />
        </div>
        <h1 className="form-title">Set up your NovaFolio</h1>
        <p className="hero-subtitle">
          We&apos;ll use this information to pre-fill your portfolio. You can edit everything later.
        </p>
        <p className="hero-subtitle">
          We&apos;ll use this information to pre-fill your portfolio. You can edit everything later.
        </p>

        {selectedTemplate && (
          <p className="selected-template-label">Template: {selectedTemplate}</p>
        )}

        {renderStep()}

        <div className="form-actions">
          {currentStep > 1 && (
            <button type="button" className="secondary-button" onClick={onBack}>
              Back
            </button>
          )}
          <button type="button" className="primary-button" onClick={onNext}>
            {currentStep === totalSteps ? 'Finish' : 'Next'}
          </button>
        </div>
      </section>
    </main>
  )
}

export default OnboardingForm
