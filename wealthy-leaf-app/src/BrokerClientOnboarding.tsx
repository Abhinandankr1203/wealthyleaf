import React, { useState } from 'react';

interface OnboardingStep {
  id: number;
  title: string;
  description: string;
  completed: boolean;
}

interface ClientData {
  // Personal Information
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  
  // KYC Information
  panNumber: string;
  aadhaarNumber: string;
  kycStatus: 'pending' | 'in-progress' | 'completed' | 'rejected';
  
  // Financial Information
  annualIncome: string;
  investmentExperience: 'beginner' | 'intermediate' | 'advanced';
  riskTolerance: 'conservative' | 'moderate' | 'aggressive';
  investmentGoals: string[];
  
  // Bank Information
  bankName: string;
  accountNumber: string;
  ifscCode: string;
  
  // Address Information
  address: string;
  city: string;
  state: string;
  pincode: string;
}

const BrokerClientOnboarding: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [clientData, setClientData] = useState<ClientData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: 'male',
    panNumber: '',
    aadhaarNumber: '',
    kycStatus: 'pending',
    annualIncome: '',
    investmentExperience: 'beginner',
    riskTolerance: 'moderate',
    investmentGoals: [],
    bankName: '',
    accountNumber: '',
    ifscCode: '',
    address: '',
    city: '',
    state: '',
    pincode: ''
  });

  const [onboardingSteps] = useState<OnboardingStep[]>([
    { id: 1, title: 'Personal Information', description: 'Basic client details', completed: false },
    { id: 2, title: 'KYC Verification', description: 'Identity verification', completed: false },
    { id: 3, title: 'Risk Profiling', description: 'Investment risk assessment', completed: false },
    { id: 4, title: 'Bank Details', description: 'Banking information', completed: false },
    { id: 5, title: 'Document Upload', description: 'Required documents', completed: false },
    { id: 6, title: 'Review & Submit', description: 'Final review', completed: false }
  ]);

  const investmentGoalOptions = [
    'Wealth Creation',
    'Retirement Planning',
    'Child Education',
    'Tax Saving',
    'Emergency Fund',
    'Home Purchase',
    'Regular Income'
  ];

  const handleInputChange = (field: keyof ClientData, value: string) => {
    setClientData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleGoalToggle = (goal: string) => {
    setClientData(prev => ({
      ...prev,
      investmentGoals: prev.investmentGoals.includes(goal)
        ? prev.investmentGoals.filter(g => g !== goal)
        : [...prev.investmentGoals, goal]
    }));
  };

  const nextStep = () => {
    if (currentStep < onboardingSteps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderPersonalInfo = () => (
    <div className="row">
      <div className="col-md-6 mb-3">
        <label className="form-label">First Name *</label>
        <input
          type="text"
          className="form-control"
          value={clientData.firstName}
          onChange={(e) => handleInputChange('firstName', e.target.value)}
          required
        />
      </div>
      <div className="col-md-6 mb-3">
        <label className="form-label">Last Name *</label>
        <input
          type="text"
          className="form-control"
          value={clientData.lastName}
          onChange={(e) => handleInputChange('lastName', e.target.value)}
          required
        />
      </div>
      <div className="col-md-6 mb-3">
        <label className="form-label">Email Address *</label>
        <input
          type="email"
          className="form-control"
          value={clientData.email}
          onChange={(e) => handleInputChange('email', e.target.value)}
          required
        />
      </div>
      <div className="col-md-6 mb-3">
        <label className="form-label">Phone Number *</label>
        <input
          type="tel"
          className="form-control"
          value={clientData.phone}
          onChange={(e) => handleInputChange('phone', e.target.value)}
          required
        />
      </div>
      <div className="col-md-6 mb-3">
        <label className="form-label">Date of Birth *</label>
        <input
          type="date"
          className="form-control"
          value={clientData.dateOfBirth}
          onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
          required
        />
      </div>
      <div className="col-md-6 mb-3">
        <label className="form-label">Gender *</label>
        <select
          className="form-select"
          value={clientData.gender}
          onChange={(e) => handleInputChange('gender', e.target.value)}
        >
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
      </div>
    </div>
  );

  const renderKYCVerification = () => (
    <div className="row">
      <div className="col-12 mb-4">
        <div className="alert alert-info">
          <i className="fas fa-info-circle me-2"></i>
          KYC verification is mandatory for mutual fund investments as per SEBI regulations.
        </div>
      </div>
      <div className="col-md-6 mb-3">
        <label className="form-label">PAN Number *</label>
        <input
          type="text"
          className="form-control text-uppercase"
          placeholder="ABCDE1234F"
          value={clientData.panNumber}
          onChange={(e) => handleInputChange('panNumber', e.target.value.toUpperCase())}
          maxLength={10}
          required
        />
        <small className="text-muted">Enter 10-digit PAN number</small>
      </div>
      <div className="col-md-6 mb-3">
        <label className="form-label">Aadhaar Number *</label>
        <input
          type="text"
          className="form-control"
          placeholder="1234 5678 9012"
          value={clientData.aadhaarNumber}
          onChange={(e) => handleInputChange('aadhaarNumber', e.target.value)}
          maxLength={12}
          required
        />
        <small className="text-muted">Enter 12-digit Aadhaar number</small>
      </div>
      <div className="col-12 mb-3">
        <div className="card bg-light">
          <div className="card-body">
            <h6><i className="fas fa-video me-2"></i>Video KYC Options</h6>
            <div className="row">
              <div className="col-md-4">
                <button className="btn btn-outline-primary w-100">
                  <i className="fas fa-camera me-2"></i>Start Video KYC
                </button>
              </div>
              <div className="col-md-4">
                <button className="btn btn-outline-success w-100">
                  <i className="fas fa-id-card me-2"></i>Aadhaar eKYC
                </button>
              </div>
              <div className="col-md-4">
                <button className="btn btn-outline-info w-100">
                  <i className="fas fa-upload me-2"></i>Upload Documents
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderRiskProfiling = () => (
    <div className="row">
      <div className="col-12 mb-4">
        <h5>Investment Profile Assessment</h5>
        <p className="text-muted">Help us understand your investment preferences and risk tolerance.</p>
      </div>
      <div className="col-md-6 mb-3">
        <label className="form-label">Annual Income *</label>
        <select
          className="form-select"
          value={clientData.annualIncome}
          onChange={(e) => handleInputChange('annualIncome', e.target.value)}
        >
          <option value="">Select Income Range</option>
          <option value="below-3L">Below ₹3 Lakhs</option>
          <option value="3L-5L">₹3 - 5 Lakhs</option>
          <option value="5L-10L">₹5 - 10 Lakhs</option>
          <option value="10L-25L">₹10 - 25 Lakhs</option>
          <option value="25L-50L">₹25 - 50 Lakhs</option>
          <option value="above-50L">Above ₹50 Lakhs</option>
        </select>
      </div>
      <div className="col-md-6 mb-3">
        <label className="form-label">Investment Experience *</label>
        <select
          className="form-select"
          value={clientData.investmentExperience}
          onChange={(e) => handleInputChange('investmentExperience', e.target.value)}
        >
          <option value="beginner">Beginner (0-2 years)</option>
          <option value="intermediate">Intermediate (2-5 years)</option>
          <option value="advanced">Advanced (5+ years)</option>
        </select>
      </div>
      <div className="col-12 mb-3">
        <label className="form-label">Risk Tolerance *</label>
        <div className="row">
          <div className="col-md-4">
            <div className={`card ${clientData.riskTolerance === 'conservative' ? 'border-success' : ''}`}>
              <div className="card-body text-center">
                <input
                  type="radio"
                  name="riskTolerance"
                  value="conservative"
                  checked={clientData.riskTolerance === 'conservative'}
                  onChange={(e) => handleInputChange('riskTolerance', e.target.value)}
                  className="form-check-input mb-2"
                />
                <h6 className="text-success">Conservative</h6>
                <small>Low risk, stable returns</small>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className={`card ${clientData.riskTolerance === 'moderate' ? 'border-warning' : ''}`}>
              <div className="card-body text-center">
                <input
                  type="radio"
                  name="riskTolerance"
                  value="moderate"
                  checked={clientData.riskTolerance === 'moderate'}
                  onChange={(e) => handleInputChange('riskTolerance', e.target.value)}
                  className="form-check-input mb-2"
                />
                <h6 className="text-warning">Moderate</h6>
                <small>Balanced risk-return</small>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className={`card ${clientData.riskTolerance === 'aggressive' ? 'border-danger' : ''}`}>
              <div className="card-body text-center">
                <input
                  type="radio"
                  name="riskTolerance"
                  value="aggressive"
                  checked={clientData.riskTolerance === 'aggressive'}
                  onChange={(e) => handleInputChange('riskTolerance', e.target.value)}
                  className="form-check-input mb-2"
                />
                <h6 className="text-danger">Aggressive</h6>
                <small>High risk, high returns</small>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="col-12 mb-3">
        <label className="form-label">Investment Goals (Select multiple)</label>
        <div className="row">
          {investmentGoalOptions.map(goal => (
            <div key={goal} className="col-md-4 mb-2">
              <div className="form-check">
                <input
                  type="checkbox"
                  className="form-check-input"
                  checked={clientData.investmentGoals.includes(goal)}
                  onChange={() => handleGoalToggle(goal)}
                />
                <label className="form-check-label">{goal}</label>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderBankDetails = () => (
    <div className="row">
      <div className="col-12 mb-4">
        <div className="alert alert-warning">
          <i className="fas fa-exclamation-triangle me-2"></i>
          Bank account should be in the same name as PAN card for seamless transactions.
        </div>
      </div>
      <div className="col-md-6 mb-3">
        <label className="form-label">Bank Name *</label>
        <select
          className="form-select"
          value={clientData.bankName}
          onChange={(e) => handleInputChange('bankName', e.target.value)}
        >
          <option value="">Select Bank</option>
          <option value="SBI">State Bank of India</option>
          <option value="HDFC">HDFC Bank</option>
          <option value="ICICI">ICICI Bank</option>
          <option value="AXIS">Axis Bank</option>
          <option value="KOTAK">Kotak Mahindra Bank</option>
          <option value="PNB">Punjab National Bank</option>
          <option value="BOB">Bank of Baroda</option>
          <option value="OTHER">Other</option>
        </select>
      </div>
      <div className="col-md-6 mb-3">
        <label className="form-label">Account Number *</label>
        <input
          type="text"
          className="form-control"
          value={clientData.accountNumber}
          onChange={(e) => handleInputChange('accountNumber', e.target.value)}
          required
        />
      </div>
      <div className="col-md-6 mb-3">
        <label className="form-label">IFSC Code *</label>
        <input
          type="text"
          className="form-control text-uppercase"
          placeholder="SBIN0001234"
          value={clientData.ifscCode}
          onChange={(e) => handleInputChange('ifscCode', e.target.value.toUpperCase())}
          maxLength={11}
          required
        />
      </div>
      <div className="col-md-6 mb-3">
        <button className="btn btn-outline-info mt-4">
          <i className="fas fa-search me-2"></i>Verify IFSC
        </button>
      </div>
    </div>
  );

  const renderDocumentUpload = () => (
    <div className="row">
      <div className="col-12 mb-4">
        <h5>Document Upload</h5>
        <p className="text-muted">Upload the following documents for account verification.</p>
      </div>
      <div className="col-md-6 mb-3">
        <div className="card">
          <div className="card-body">
            <h6><i className="fas fa-id-card me-2"></i>PAN Card</h6>
            <div className="upload-area border-2 border-dashed p-4 text-center">
              <i className="fas fa-cloud-upload-alt fa-2x text-muted mb-2"></i>
              <p>Click to upload or drag and drop</p>
              <input type="file" className="form-control" accept=".jpg,.jpeg,.png,.pdf" />
            </div>
          </div>
        </div>
      </div>
      <div className="col-md-6 mb-3">
        <div className="card">
          <div className="card-body">
            <h6><i className="fas fa-address-card me-2"></i>Aadhaar Card</h6>
            <div className="upload-area border-2 border-dashed p-4 text-center">
              <i className="fas fa-cloud-upload-alt fa-2x text-muted mb-2"></i>
              <p>Click to upload or drag and drop</p>
              <input type="file" className="form-control" accept=".jpg,.jpeg,.png,.pdf" />
            </div>
          </div>
        </div>
      </div>
      <div className="col-md-6 mb-3">
        <div className="card">
          <div className="card-body">
            <h6><i className="fas fa-university me-2"></i>Bank Statement</h6>
            <div className="upload-area border-2 border-dashed p-4 text-center">
              <i className="fas fa-cloud-upload-alt fa-2x text-muted mb-2"></i>
              <p>Click to upload or drag and drop</p>
              <input type="file" className="form-control" accept=".jpg,.jpeg,.png,.pdf" />
            </div>
          </div>
        </div>
      </div>
      <div className="col-md-6 mb-3">
        <div className="card">
          <div className="card-body">
            <h6><i className="fas fa-file-signature me-2"></i>Signature</h6>
            <div className="upload-area border-2 border-dashed p-4 text-center">
              <i className="fas fa-cloud-upload-alt fa-2x text-muted mb-2"></i>
              <p>Click to upload or drag and drop</p>
              <input type="file" className="form-control" accept=".jpg,.jpeg,.png" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderReviewSubmit = () => (
    <div className="row">
      <div className="col-12 mb-4">
        <h5>Review & Submit</h5>
        <p className="text-muted">Please review all information before submitting the application.</p>
      </div>
      <div className="col-md-6">
        <div className="card">
          <div className="card-header">
            <h6>Personal Information</h6>
          </div>
          <div className="card-body">
            <p><strong>Name:</strong> {clientData.firstName} {clientData.lastName}</p>
            <p><strong>Email:</strong> {clientData.email}</p>
            <p><strong>Phone:</strong> {clientData.phone}</p>
            <p><strong>DOB:</strong> {clientData.dateOfBirth}</p>
          </div>
        </div>
      </div>
      <div className="col-md-6">
        <div className="card">
          <div className="card-header">
            <h6>Investment Profile</h6>
          </div>
          <div className="card-body">
            <p><strong>Risk Tolerance:</strong> {clientData.riskTolerance}</p>
            <p><strong>Experience:</strong> {clientData.investmentExperience}</p>
            <p><strong>Income:</strong> {clientData.annualIncome}</p>
            <p><strong>Goals:</strong> {clientData.investmentGoals.join(', ')}</p>
          </div>
        </div>
      </div>
      <div className="col-12 mt-3">
        <div className="form-check">
          <input type="checkbox" className="form-check-input" required />
          <label className="form-check-label">
            I agree to the <a href="#" className="text-primary">Terms & Conditions</a> and <a href="#" className="text-primary">Privacy Policy</a>
          </label>
        </div>
      </div>
    </div>
  );

  const renderStepContent = () => {
    switch (currentStep) {
      case 1: return renderPersonalInfo();
      case 2: return renderKYCVerification();
      case 3: return renderRiskProfiling();
      case 4: return renderBankDetails();
      case 5: return renderDocumentUpload();
      case 6: return renderReviewSubmit();
      default: return renderPersonalInfo();
    }
  };

  return (
    <div className="broker-client-onboarding">
      <div className="container-fluid p-4">
        <div className="row">
          <div className="col-12">
            <h2 className="mb-4">
              <i className="fas fa-user-plus me-2"></i>Client Onboarding
            </h2>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="card">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center">
                  {onboardingSteps.map((step, index) => (
                    <div key={step.id} className="d-flex flex-column align-items-center">
                      <div className={`rounded-circle d-flex align-items-center justify-content-center ${
                        currentStep >= step.id ? 'bg-primary text-white' : 'bg-light text-muted'
                      }`} style={{ width: '40px', height: '40px' }}>
                        {currentStep > step.id ? (
                          <i className="fas fa-check"></i>
                        ) : (
                          step.id
                        )}
                      </div>
                      <small className="mt-2 text-center">
                        <div className="fw-bold">{step.title}</div>
                        <div className="text-muted">{step.description}</div>
                      </small>
                      {index < onboardingSteps.length - 1 && (
                        <div className={`position-absolute ${
                          currentStep > step.id ? 'bg-primary' : 'bg-light'
                        }`} style={{ 
                          width: '100px', 
                          height: '2px', 
                          top: '20px',
                          left: '50%',
                          transform: 'translateX(50%)',
                          zIndex: -1
                        }}></div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Step Content */}
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-header">
                <h5>{onboardingSteps[currentStep - 1]?.title}</h5>
              </div>
              <div className="card-body">
                {renderStepContent()}
              </div>
              <div className="card-footer d-flex justify-content-between">
                <button 
                  className="btn btn-outline-secondary"
                  onClick={prevStep}
                  disabled={currentStep === 1}
                >
                  <i className="fas fa-arrow-left me-2"></i>Previous
                </button>
                <div className="d-flex gap-2">
                  <button className="btn btn-outline-primary">
                    <i className="fas fa-save me-2"></i>Save Draft
                  </button>
                  {currentStep === onboardingSteps.length ? (
                    <button className="btn btn-success">
                      <i className="fas fa-paper-plane me-2"></i>Submit Application
                    </button>
                  ) : (
                    <button className="btn btn-primary" onClick={nextStep}>
                      Next<i className="fas fa-arrow-right ms-2"></i>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrokerClientOnboarding;