import { useState } from 'react'
import './App.css'
import Landing from './pages/Landing.jsx'
import OnboardingForm from './components/OnboardingForm.jsx'
import PortfolioPreview from './components/PortfolioPreview.jsx'
import AuthView from './components/AuthView.jsx'
import TemplateSelector from './components/TemplateSelector.jsx'

const TOTAL_STEPS = 5

function App() {
  const [view, setView] = useState('auth') // 'auth' | 'landing' | 'onboarding' | 'preview'
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedTemplate, setSelectedTemplate] = useState(null)
  const [deployMode, setDeployMode] = useState('editor') // 'editor' | 'preview'
  const [portfolioData, setPortfolioData] = useState({
    fullName: '',
    college: '',
    major: '',
    graduationYear: '',
    skills: '',
    projects: '',
    projectLinks: '',
    achievements: '',
    linkedin: '',
    github: '',
    email: '',
    photoDataUrl: '',
  })

  const handleAuthSuccess = () => {
    setView('landing')
  }

  const handleStartOnboarding = () => {
    setView('onboarding')
    setSelectedTemplate(null)
    setCurrentStep(1)
  }

  const handleChangeField = (field, value) => {
    setPortfolioData((previous) => ({
      ...previous,
      [field]: value,
    }))
  }

  const handleSelectTemplate = (templateKey) => {
    setSelectedTemplate(templateKey)
  }

  const handleContinueFromTemplate = () => {
    if (!selectedTemplate) return
    setCurrentStep(1)
  }

  const handleNextStep = () => {
    setCurrentStep((step) => {
      if (step < TOTAL_STEPS) return step + 1
      setView('preview')
      return step
    })
  }

  const handleBackStep = () => {
    setCurrentStep((step) => (step > 1 ? step - 1 : step))
  }

  const handleBackToLanding = () => {
    setView('landing')
  }

  const handleEditPortfolio = () => {
    setDeployMode('editor')
    setView('onboarding')
  }

  if (view === 'auth') {
    return <AuthView onAuthSuccess={handleAuthSuccess} />
  }

  if (view === 'landing') {
    return <Landing onStart={handleStartOnboarding} />
  }

  if (view === 'onboarding') {
    if (!selectedTemplate) {
      return (
        <TemplateSelector
          selectedTemplate={selectedTemplate}
          onSelectTemplate={handleSelectTemplate}
          onContinue={handleContinueFromTemplate}
          onBack={handleBackToLanding}
        />
      )
    }

    return (
      <OnboardingForm
        currentStep={currentStep}
        totalSteps={TOTAL_STEPS}
        selectedTemplate={selectedTemplate}
        portfolioData={portfolioData}
        onChangeField={handleChangeField}
        onNext={handleNextStep}
        onBack={handleBackStep}
      />
    )
  }

  if (view === 'preview') {
    return (
      <PortfolioPreview
        portfolioData={portfolioData}
        selectedTemplate={selectedTemplate}
        deployMode={deployMode}
        onDeployModeChange={setDeployMode}
        onEdit={handleEditPortfolio}
      />
    )
  }

  return null
}

export default App
