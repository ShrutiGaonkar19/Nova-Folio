function TemplateSelector({ selectedTemplate, onSelectTemplate, onContinue, onBack }) {
  const templates = [
    {
      key: 'minimalist',
      name: 'Minimalist',
      description: 'Clean, resume-style layout with lots of whitespace and simple typography.',
      badge: 'Best for placements',
    },
    {
      key: 'tech',
      name: 'Tech-Focus',
      description:
        'Emphasizes projects, skills, and GitHub activity. Great for software and data roles.',
      badge: 'For developers',
    },
    {
      key: 'creative',
      name: 'Creative',
      description:
        'Bold visuals, large imagery, and storytelling sections for designers and creatives.',
      badge: 'Show your personality',
    },
  ]

  const handleSelect = (key) => {
    if (onSelectTemplate) onSelectTemplate(key)
  }

  const handleContinue = () => {
    if (!selectedTemplate) return
    if (onContinue) onContinue()
  }

  return (
    <main className="onboarding template-screen">
      <section className="form-card template-card-wrapper">
        <p className="step-badge">Choose a starting template</p>
        <h1 className="form-title">Pick your NovaFolio style</h1>
        <p className="hero-subtitle">
          You can customize all content later. Start with the layout that best matches your goals.
        </p>

        <div className="template-grid">
          {templates.map((template) => {
            const isActive = selectedTemplate === template.key
            return (
              <button
                key={template.key}
                type="button"
                className={isActive ? 'template-card active' : 'template-card'}
                onClick={() => handleSelect(template.key)}
              >
                <div className="template-card-badge">{template.badge}</div>
                <h2 className="template-card-title">{template.name}</h2>
                <p className="template-card-description">{template.description}</p>
              </button>
            )
          })}
        </div>

        <div className="form-actions template-actions">
          <button type="button" className="secondary-button" onClick={onBack}>
            Back
          </button>
          <button
            type="button"
            className="primary-button"
            onClick={handleContinue}
            disabled={!selectedTemplate}
          >
            Continue
          </button>
        </div>
      </section>
    </main>
  )
}

export default TemplateSelector
