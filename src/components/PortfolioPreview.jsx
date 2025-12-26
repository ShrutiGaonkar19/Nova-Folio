import { useState } from 'react'
import { generatePortfolioZip } from "../utils/generatePortfolioZip";


function PortfolioPreview({ portfolioData, selectedTemplate, deployMode, onDeployModeChange, onEdit }) {
  const {
    fullName,
    major,
    college,
    graduationYear,
    skills,
    projects,
    projectLinks,
    achievements,
    linkedin,
    github,
    email,
    photoDataUrl,
  } = portfolioData

  const skillList = skills
    ? skills
        .split(',')
        .map((skill) => skill.trim())
        .filter(Boolean)
    : []

  const projectItems = projects
    ? projects
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
    : []

  const projectLinksList = projectLinks
    ? projectLinks
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
    : []

  const achievementsList = achievements
    ? achievements
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
    : []

  const [showDeployPanel, setShowDeployPanel] = useState(false)
  const [shareLink, setShareLink] = useState('')
  const [deployMessage, setDeployMessage] = useState('')

  const themeClass =
    selectedTemplate === 'tech'
      ? 'preview-theme-dark'
      : selectedTemplate === 'creative'
      ? 'preview-theme-creative'
      : 'preview-theme-light'

  const handleScrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleGenerateShareLink = () => {
    const slug = (fullName || 'portfolio')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
    const url = `${window.location.origin}/preview/${slug || 'portfolio'}`
    setShareLink(url)
    setDeployMessage(
      'Shareable preview link generated. You can deploy this build on Vercel or Netlify later.'
    )
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).catch(() => {})
    }
    if (onDeployModeChange) {
      onDeployModeChange('preview')
    }
    try {
      window.history.pushState({}, '', `/preview/${slug || 'portfolio'}`)
    } catch {
      // ignore history errors in unsupported environments
    }
  }

  const handleDownloadSource = async () => {
  await generatePortfolioZip(portfolioData);
  setDeployMessage(
    "Portfolio ZIP downloaded. Upload it to Vercel or Netlify to deploy."
  );
};


  const handleToggleDeployPanel = () => {
    setShowDeployPanel((open) => !open)
  }

  return (
    <div className={`preview-layout ${themeClass} ${deployMode === 'preview' ? 'preview-mode-live' : ''}`}>
      <header className="preview-nav">
        <div className="preview-nav-inner">
          <div className="preview-logo">NovaFolio</div>
          <nav className="preview-nav-links">
            <button type="button" onClick={() => handleScrollTo('pv-home')}>
              Home
            </button>
            <button type="button" onClick={() => handleScrollTo('pv-about')}>
              About
            </button>
            <button type="button" onClick={() => handleScrollTo('pv-projects')}>
              Projects
            </button>
            <button type="button" onClick={() => handleScrollTo('pv-achievements')}>
              Achievements
            </button>
            <button type="button" onClick={() => handleScrollTo('pv-contact')}>
              Contact
            </button>
          </nav>
          <div className="preview-nav-actions">
            <button
              type="button"
              className="secondary-button preview-publish"
              onClick={handleToggleDeployPanel}
            >
              Deploy / Publish
            </button>
            {onEdit && (
              <button type="button" className="secondary-button preview-edit" onClick={onEdit}>
                Edit
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="preview-page">
        {showDeployPanel && (
          <section className="preview-deploy-panel">
            <h2 className="preview-deploy-title">Publish options</h2>
            <p className="preview-deploy-text">
              Choose how you want to share your NovaFolio. For real deployments, we recommend platforms
              like Vercel or Netlify.
            </p>
            <div className="preview-deploy-actions">
              <button type="button" className="primary-button preview-deploy-button" onClick={handleGenerateShareLink}>
                Generate Shareable Link (Preview Mode)
              </button>
              <button type="button" className="secondary-button preview-deploy-button" onClick={handleDownloadSource}>
                Download Source Code (Instructions)
              </button>
            </div>
            {shareLink && (
              <div className="preview-deploy-link-row">
                <span className="preview-deploy-link-label">Preview link:</span>
                <a href={shareLink} className="preview-deploy-link" target="_blank" rel="noreferrer">
                  {shareLink}
                </a>
              </div>
            )}
            {deployMessage && <p className="preview-deploy-message">{deployMessage}</p>}
          </section>
        )}

        <section id="pv-home" className="preview-hero">
          <div className="preview-hero-inner">
            <div className="preview-hero-media">
              {photoDataUrl ? (
                <img
                  src={photoDataUrl}
                  alt={fullName ? `${fullName} profile` : 'Profile photo'}
                  className="preview-hero-photo"
                />
              ) : (
                <div className="preview-hero-photo placeholder">
                  <span>{fullName ? fullName.charAt(0).toUpperCase() : 'N'}</span>
                </div>
              )}
            </div>

            <div className="preview-hero-text">
              <p className="preview-hero-eyebrow">Welcome to my portfolio</p>
              <h1 className="preview-hero-name">{fullName || 'Your Name'}</h1>
              {major && <p className="preview-hero-major">{major}</p>}
              {(college || graduationYear) && (
                <p className="preview-hero-meta">
                  {college && <span>{college}</span>}
                  {college && graduationYear && <span> · </span>}
                  {graduationYear && <span>Class of {graduationYear}</span>}
                </p>
              )}

              {(email || linkedin || github) && (
                <div className="preview-hero-links">
                  {email && <span className="preview-hero-chip">{email}</span>}
                  {linkedin && <span className="preview-hero-chip">LinkedIn</span>}
                  {github && <span className="preview-hero-chip">GitHub</span>}
                </div>
              )}

              {selectedTemplate && (
                <p className="preview-hero-template">Template: {selectedTemplate}</p>
              )}
            </div>
          </div>
        </section>

        <section id="pv-about" className="preview-section">
          <h2 className="preview-section-title">About</h2>
          <p className="preview-about-body">
            {fullName ? (
              <>
                Hi, I&apos;m {fullName}
                {major && <> — a {major} student</>}
                {college && <> at {college}</>}
                {graduationYear && <> (Class of {graduationYear})</>}.
                I&apos;m excited about building real-world projects and exploring new opportunities.
              </>
            ) : (
              'Add a short introduction about yourself in the form to personalize this section.'
            )}
          </p>
        </section>

        {skillList.length > 0 && (
          <section className="preview-section">
            <h2 className="preview-section-title">Skills</h2>
            <div className="preview-skill-list">
              {skillList.map((skill) => (
                <span key={skill} className="preview-skill-badge">
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        {projectItems.length > 0 && (
          <section id="pv-projects" className="preview-section">
            <h2 className="preview-section-title">Projects</h2>
            <div className="preview-project-grid">
              {projectItems.map((project, index) => {
                const [rawTitle, ...rest] = project.split('-')
                const title = rawTitle?.trim()
                const description = rest.join('-').trim()
                const projectUrl = projectLinksList[index]

                return (
                  <article key={index} className="preview-project-card">
                    <h3 className="preview-project-title">{title || `Project ${index + 1}`}</h3>
                    {description && (
                      <p className="preview-project-description">{description}</p>
                    )}
                    {projectUrl ? (
                      <a
                        href={projectUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="preview-project-button preview-project-link"
                      >
                        View Project
                      </a>
                    ) : (
                      <button type="button" className="preview-project-button" disabled>
                        View Project
                      </button>
                    )}
                  </article>
                )
              })}
            </div>
          </section>
        )}

        {achievementsList.length > 0 && (
          <section id="pv-achievements" className="preview-section">
            <h2 className="preview-section-title">Achievements</h2>
            <ul className="preview-achievements-list">
              {achievementsList.map((item, index) => (
                <li key={index} className="preview-achievements-item">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        )}

        {(email || linkedin || github) && (
          <section id="pv-contact" className="preview-section preview-section-last">
            <h2 className="preview-section-title">Contact & Links</h2>
            <div className="preview-contact-list">
              {email && (
                <a href={`mailto:${email}`} className="preview-contact-item">
                  <span className="preview-contact-label">Email</span>
                  <span className="preview-contact-value">{email}</span>
                </a>
              )}
              {linkedin && (
                <a href={linkedin} target="_blank" rel="noreferrer" className="preview-contact-item">
                  <span className="preview-contact-label">LinkedIn</span>
                  <span className="preview-contact-value">{linkedin}</span>
                </a>
              )}
              {github && (
                <a href={github} target="_blank" rel="noreferrer" className="preview-contact-item">
                  <span className="preview-contact-label">GitHub</span>
                  <span className="preview-contact-value">{github}</span>
                </a>
              )}
            </div>
          </section>
        )}
      </main>
    </div>
  )
}

export default PortfolioPreview
