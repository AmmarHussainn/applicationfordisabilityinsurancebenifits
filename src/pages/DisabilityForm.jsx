



// import React from 'react';

// const DisabilityForm = () => {
//   const handleSubmit = async () => {
//     try {
//       const formData = new FormData();
      
//       // Basic information
//       formData.append("submission[153][first]", "Ammar");
//       formData.append("submission[153][middle]", "Hussain");
//       formData.append("submission[153][last]", "Price");
//       formData.append("submission[154]", "123-23-2132");
//       formData.append("submission[155]", "Yes");
      
//       // Date fields
//       formData.append("submission[158][month]", "08");
//       formData.append("submission[158][day]", "04");
//       formData.append("submission[158][year]", "2025");
//       formData.append("submission[161][month]", "08");
//       formData.append("submission[161][day]", "09");
//       formData.append("submission[161][year]", "2025");
      
//       // Checkboxes and radio buttons
//       formData.append("submission[160]", "Yes");
//       formData.append("submission[163]", "Yes");
//       formData.append("submission[165]", "Yes");
//       formData.append("submission[168]", "Yes");
//       formData.append("submission[169]", "Yes");
//       formData.append("submission[171]", "Yes");
//       formData.append("submission[175]", "No");
//       formData.append("submission[180]", "Other (Explain in Remarks)");
//       formData.append("submission[210]", "No");
//       formData.append("submission[212]", "Yes");
//       formData.append("submission[221]", "Yes");
//       formData.append("submission[223]", "No");
//       formData.append("submission[226]", "No");
//       formData.append("submission[228]", "No");
//       formData.append("submission[229]", "Yes");
//       formData.append("submission[243]", "Yes");
//       formData.append("submission[243]", "Unknown");
//       formData.append("submission[257]", "Enroll in Direct Express");
//       formData.append("submission[280]", "No");
      
//       // Text fields
//       formData.append("submission[159]", "karachi");
//       formData.append("submission[162]", "422");
//       formData.append("submission[164]", "dsfasf");
//       formData.append("submission[166]", "231-21-3232");
//       formData.append("submission[167]", "cdsacdasc");
//       formData.append("submission[170]", "testet");
//       formData.append("submission[177]", "testest");
//       formData.append("submission[179]", "Los Angeles");
//       formData.append("submission[181]", "12-31-2002");
//       formData.append("submission[182]", "12-31-2002");
//       formData.append("submission[207]", "sdasfdasfdasf");
//       formData.append("submission[211]", "dsadd");
//       formData.append("submission[213]", "sdfdasfasdf");
//       formData.append("submission[215]", "6345 Balboa Blvd., Bldg 2, Ste 247 Encino, CA 91316");
//       formData.append("submission[217]", "fdsfdasf");
//       formData.append("submission[242]", "cdssdac");
//       formData.append("submission[244]", "ffsdfas");
//       formData.append("submission[247]", "24: , cdssdac\n\n25: Yes, Unknown, ffsdfas\n\n22a: sdfdasf\n\n22b: sdfdasf");
//       formData.append("submission[254]", "123213");
//       formData.append("submission[255]", "332424");
//       formData.append("submission[261]", "6345 Balboa Blvd., Bldg 2, Ste 247 Encino, CA 91316");
//       formData.append("submission[263]", "nazrul islam road");
//       formData.append("submission[275]", "Stuart fdsfas Price");
//       formData.append("submission[276]", "123-23-2132");
      
//       // Complex fields
//       formData.append("submission[172][option1-3]", "I became entitled, or expect to become entitled, beginning");
//       formData.append("submission[172][shorttext-9]", "sdcc");
//       formData.append("submission[172][shorttext-10]", "sdsf");
//       formData.append("submission[172][option1-6]", "I became eligible, or expect to become eligible, beginning");
//       formData.append("submission[172][shorttext-11]", "cdsc");
//       formData.append("submission[172][shorttext-12]", "wdeewd");
      
//       formData.append("submission[214][shorttext-1]", "1231");
//       formData.append("submission[214][shorttext-2]", "1233");
//       formData.append("submission[214][shorttext-5]", "12");
//       formData.append("submission[214][shorttext-4]", "123123");
      
//       formData.append("submission[216][shorttext-1]", "1233");
//       formData.append("submission[216][shorttext-2]", "123123");
//       formData.append("submission[216][shorttext-5]", "123");
//       formData.append("submission[216][shorttext-4]", "123123");
      
//       formData.append("submission[218][shorttext-1]", "12");
//       formData.append("submission[218][shorttext-2]", "1233");
//       formData.append("submission[218][shorttext-5]", "12");
//       formData.append("submission[218][shorttext-4]", "123123");
      
//       formData.append("submission[222][option1-3]", "This year");
//       formData.append("submission[222][shorttext-4]", "Resolve Law Group");
//       formData.append("submission[222][option2-3]", "Last year");
//       formData.append("submission[222][shorttext-1]", "Resolve Law Group");
      
//       formData.append("submission[224][shorttext-1]", "123");
//       formData.append("submission[224][shorttext-2]", "1123123");
      
//       formData.append("submission[225][shorttext-1]", "asd");
//       formData.append("submission[225][shorttext-2]", "$123213");
      
//       // Address fields
//       formData.append("submission[258][addr_line1]", "6345 Balboa Blvd., Bldg 2, Ste 247 Encino, CA 91316");
//       formData.append("submission[258][addr_line2]", "nazrul islam road");
//       formData.append("submission[258][city]", "Los Angeles");
//       formData.append("submission[258][state]", "123213");
//       formData.append("submission[258][postal]", "91316");
      
//       // Phone field
//       formData.append("submission[252][area]", "0311");
//       formData.append("submission[252][phone]", "3259170");
      
//       // Signature fields (using URLs from your example)
//       formData.append("submission[250]", "https://www.jotform.com/uploads/linerlegal/252101421160436/6309883031217179816/6309883031217179816_signature_250.png");
//       formData.append("submission[260]", "https://www.jotform.com/uploads/linerlegal/252101421160436/6309883031217179816/6309883031217179816_signature_260.png");
//       formData.append("submission[262]", "https://www.jotform.com/uploads/linerlegal/252101421160436/6309883031217179816/6309883031217179816_signature_262.png");

//       const response = await fetch(
//         'https://api.jotform.com/form/252101421160436/submissions?apiKey=07c05b71d9b676d89fe92feaa1b77979',
//         {
//           method: 'POST',
//           body: formData,
//           headers: {
//             'Accept': 'application/json',
//           },
//         }
//       );

//       if (response.ok) {
//         const result = await response.json();
//         console.log('Submission successful:', result);
//         alert('Hardcoded data submitted successfully!');
//       } else {
//         console.error('Submission failed:', response.statusText);
//         alert('Submission failed. Check console for details.');
//       }
//     } catch (error) {
//       console.error('Error submitting form:', error);
//       alert('Error submitting form. Check console for details.');
//     }
//   };

//   return (
//     <div className="flex justify-center mt-8">
//       <button
//         onClick={handleSubmit}
//         className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
//       >
//         Submit Hardcoded Data
//       </button>
//     </div>
//   );
// };

// export default DisabilityForm;


import React, { useState, useRef } from 'react';
import { ArrowLeft, ArrowRight, Check, X, Loader2 } from 'lucide-react';
import SignatureCanvas from 'react-signature-canvas';

const lightTheme = {
  '--bg-color': '#dee8f1',
  '--text-color': '#eaf5fa',
  '--primary-color': '#0c3d63',
  '--secondary-color': '#dff4fb',
  '--card-bg': '#dee8f1',
  '--border-color': '#334155',
  '--input-bg': '#dee8f1',
  '--input-text': '#0c3d63',
  '--label-text': '#0c3d63',
  '--chat-user-bg': '#0a79c4',
  '--chat-user-text': '#eaf5fa',
  '--chat-avatar-bg': '#0a79c4',
  '--chat-avatar-text': '#eaf5fa',
  '--error-bg': '#7f1d1d',
  '--error-text': '#fecaca',
  '--error-color': '#f87171',
};

const darkTheme = {
  '--bg-color': '#07264e',
  '--text-color': '#f8fafc',
  '--primary-color': '#c4ecfe',
  '--secondary-color': '#011933',
  '--card-bg': '#1e293b',
  '--border-color': '#334155',
  '--input-bg': '#1e293b',
  '--input-text': '#f8fafc',
  '--label-text': '#c4ecfe',
  '--chat-user-bg': '#c4ecfe',
  '--chat-user-text': '#07264e',
  '--chat-avatar-bg': '#c4ecfe',
  '--chat-avatar-text': '#07264e',
  '--error-bg': '#7f1d1d',
  '--error-text': '#fecaca',
  '--error-color': '#f87171',
};

const DisabilityForm = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: '',
    middleName: '',
    lastName: '',
    ssn: '',
    ssnConfirm: '',
    birthDate: { month: '', day: '', year: '' },
    address: '',
    city: '',
    state: '',
    zip: '',
    phone: { area: '', number: '' },
    email: '',
    sameMailingAddress: 'Yes',
    mailingAddress: '',
    mailingCity: '',
    mailingState: '',
    mailingZip: '',
    disabilityDate: { month: '', day: '', year: '' },
    unableToWork: 'Yes',
    unableToWorkSince: { month: '', day: '', year: '' },
    isCurrentlyWorking: 'No',
    lastWorked: { month: '', day: '', year: '' },
    lastEmployerName: '',
    lastEmployerAddress: '',
    doctorName: '',
    doctorAddress: '',
    doctorPhone: { area: '', number: '' },
    hospitalDates: '',
    hospitalNames: '',
    medicalConditions: '',
    receivingOtherBenefits: 'No',
    appliedForOtherBenits: 'No',
    otherBenefitsType: '',
    otherBenefitsDate: { month: '', day: '', year: '' },
    hasRepresentative: 'No',
    representativeName: '',
    representativeAddress: '',
    representativePhone: { area: '', number: '' },
    wantsDirectDeposit: 'Yes',
    bankName: '',
    accountType: 'Checking',
    routingNumber: '',
    accountNumber: '',
    signature: '',
    signatureDate: { month: '', day: '', year: '' },
    signatureConsent: false,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [theme, setTheme] = useState('light');
  const sigCanvas = useRef(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleDateChange = (e) => {
    const { name, value } = e.target;
    const [field, part] = name.split('.');
    setFormData((prev) => ({
      ...prev,
      [field]: {
        ...prev[field],
        [part]: value,
      },
    }));
  };

  const handlePhoneChange = (e) => {
    const { name, value } = e.target;
    const [field, part] = name.split('.');
    setFormData((prev) => ({
      ...prev,
      [field]: {
        ...prev[field],
        [part]: value,
      },
    }));
  };

  const clearSignature = () => {
    sigCanvas.current.clear();
    setFormData((prev) => ({ ...prev, signature: '' }));
  };

  const saveSignature = () => {
    setFormData((prev) => ({ ...prev, signature: sigCanvas.current.toDataURL() }));
  };

  const validateStep = (step) => {
    const newErrors = {};
    if (step === 1) {
      if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
      if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
      if (!formData.ssn.trim() || !/^\d{3}-\d{2}-\d{4}$/.test(formData.ssn)) {
        newErrors.ssn = 'Valid SSN is required (XXX-XX-XXXX)';
      }
      if (!formData.ssnConfirm.trim() || formData.ssnConfirm !== formData.ssn) {
        newErrors.ssnConfirm = 'SSN confirmation must match';
      }
      if (!formData.birthDate.month || !formData.birthDate.day || !formData.birthDate.year) {
        newErrors.birthDate = 'Complete birth date is required';
      }
    }

    if (step === 2) {
      if (!formData.address.trim()) newErrors.address = 'Address is required';
      if (!formData.city.trim()) newErrors.city = 'City is required';
      if (!formData.state.trim()) newErrors.state = 'State is required';
      if (!formData.zip.trim() || !/^\d{5}$/.test(formData.zip)) {
        newErrors.zip = 'Valid 5-digit ZIP code is required';
      }
      if (!formData.phone.area || !formData.phone.number) {
        newErrors.phone = 'Complete phone number is required';
      }
      if (!formData.email.trim() || !/^\S+@\S+\.\S+$/.test(formData.email)) {
        newErrors.email = 'Valid email is required';
      }
    }

    if (step === 3) {
      if (!formData.unableToWorkSince.month || !formData.unableToWorkSince.day || !formData.unableToWorkSince.year) {
        newErrors.unableToWorkSince = 'Date unable to work is required';
      }
      if (formData.isCurrentlyWorking === 'No' && (!formData.lastWorked.month || !formData.lastWorked.day || !formData.lastWorked.year)) {
        newErrors.lastWorked = 'Last worked date is required';
      }
      if (!formData.doctorName.trim()) newErrors.doctorName = 'Doctor name is required';
      if (!formData.doctorAddress.trim()) newErrors.doctorAddress = 'Doctor address is required';
      if (!formData.doctorPhone.area || !formData.doctorPhone.number) {
        newErrors.doctorPhone = 'Doctor phone is required';
      }
    }

    if (step === 4) {
      if (!formData.signatureConsent) {
        newErrors.signatureConsent = 'You must agree to the terms';
      }
      if (!formData.signatureDate.month || !formData.signatureDate.day || !formData.signatureDate.year) {
        newErrors.signatureDate = 'Signature date is required';
      }
      if (!formData.signature) {
        newErrors.signature = 'Signature is required';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep(currentStep)) return;
    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setSubmitSuccess(true);
    } catch (error) {
      console.error('Submission error:', error);
      setErrors({ submit: 'There was an error submitting your form. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const ProgressBar = () => (
    <div className="w-full bg-secondary-color rounded-full h-2.5 mb-6">
      <div className="bg-primary-color h-2.5 rounded-full" style={{ width: `${(currentStep / 4) * 100}%` }}></div>
    </div>
  );

  const StepIndicator = () => (
    <div className="flex justify-between mb-8">
      {[1, 2, 3, 4].map((step) => (
        <div key={step} className="flex flex-col items-center">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center
              ${currentStep >= step ? 'bg-primary-color text-text-color' : 'bg-card-bg text-label-text'}
              ${currentStep === step ? 'ring-2 ring-primary-color' : ''}`}
          >
            {currentStep > step ? <Check size={20} /> : step}
          </div>
          <span className="text-sm mt-2 text-label-text">
            {step === 1 && 'Personal'}
            {step === 2 && 'Contact'}
            {step === 3 && 'Disability'}
            {step === 4 && 'Review'}
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <div
      className="min-h-screen py-8 px-4 sm:px-6 lg:px-8"
      style={theme === 'light' ? lightTheme : darkTheme}
    >
      <div className="max-w-3xl mx-auto">
        <div className="shadow rounded-lg overflow-hidden" style={{ backgroundColor: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>
          <div className="px-6 py-5 border-b" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--card-bg)' }}>
            <h1 className="text-2xl font-bold" style={{ color: 'var(--text-color)' }}>
              Disability Benefits Application
            </h1>
            <p className="mt-1 text-sm" style={{ color: 'var(--label-text)' }}>
              Step {currentStep} of 4 - Complete all sections to submit your application
            </p>
          </div>

          <div className="px-6 py-4">
            <ProgressBar />
            <StepIndicator />

            {submitSuccess ? (
              <div className="text-center py-10">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100">
                  <Check className="h-6 w-6 text-green-600" />
                </div>
                <h2 className="mt-3 text-lg font-medium" style={{ color: 'var(--text-color)' }}>
                  Application Submitted!
                </h2>
                <p className="mt-2 text-sm" style={{ color: 'var(--label-text)' }}>
                  Your disability benefits application has been successfully submitted.
                </p>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitSuccess(false);
                      setCurrentStep(1);
                      setFormData({
                        firstName: '',
                        middleName: '',
                        lastName: '',
                        ssn: '',
                        ssnConfirm: '',
                        birthDate: { month: '', day: '', year: '' },
                        address: '',
                        city: '',
                        state: '',
                        zip: '',
                        phone: { area: '', number: '' },
                        email: '',
                        sameMailingAddress: 'Yes',
                        mailingAddress: '',
                        mailingCity: '',
                        mailingState: '',
                        mailingZip: '',
                        disabilityDate: { month: '', day: '', year: '' },
                        unableToWork: 'Yes',
                        unableToWorkSince: { month: '', day: '', year: '' },
                        isCurrentlyWorking: 'No',
                        lastWorked: { month: '', day: '', year: '' },
                        lastEmployerName: '',
                        lastEmployerAddress: '',
                        doctorName: '',
                        doctorAddress: '',
                        doctorPhone: { area: '', number: '' },
                        hospitalDates: '',
                        hospitalNames: '',
                        medicalConditions: '',
                        receivingOtherBenefits: 'No',
                        appliedForOtherBenefits: 'No',
                        otherBenefitsType: '',
                        otherBenefitsDate: { month: '', day: '', year: '' },
                        hasRepresentative: 'No',
                        representativeName: '',
                        representativeAddress: '',
                        representativePhone: { area: '', number: '' },
                        wantsDirectDeposit: 'Yes',
                        bankName: '',
                        accountType: 'Checking',
                        routingNumber: '',
                        accountNumber: '',
                        signature: '',
                        signatureDate: { month: '', day: '', year: '' },
                        signatureConsent: false,
                      });
                    }}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-text-color bg-primary-color hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-color"
                  >
                    Start New Application
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Step 1: Personal Information */}
                {currentStep === 1 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-lg font-medium mb-4" style={{ color: 'var(--text-color)' }}>
                        Personal Information
                      </h2>
                      <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                        <div className="sm:col-span-2">
                          <label htmlFor="firstName" className="block text-sm font-medium" style={{ color: 'var(--label-text)' }}>
                            First Name *
                          </label>
                          <input
                            type="text"
                            name="firstName"
                            id="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            className={`mt-1 block w-full rounded-md shadow-sm focus:ring-primary-color focus:border-primary-color sm:text-sm ${
                              errors.firstName ? 'border-error-color' : 'border-border-color'
                            }`}
                            style={{ backgroundColor: 'var(--input-bg)', color: 'var(--input-text)', borderColor: 'var(--border-color)' }}
                          />
                          {errors.firstName && (
                            <p className="mt-2 text-sm" style={{ color: 'var(--error-color)' }}>
                              {errors.firstName}
                            </p>
                          )}
                        </div>
                        <div className="sm:col-span-2">
                          <label htmlFor="middleName" className="block text-sm font-medium" style={{ color: 'var(--label-text)' }}>
                            Middle Name
                          </label>
                          <input
                            type="text"
                            name="middleName"
                            id="middleName"
                            value={formData.middleName}
                            onChange={handleChange}
                            className="mt-1 block w-full rounded-md shadow-sm focus:ring-primary-color focus:border-primary-color sm:text-sm"
                            style={{ backgroundColor: 'var(--input-bg)', color: 'var(--input-text)', borderColor: 'var(--border-color)' }}
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label htmlFor="lastName" className="block text-sm font-medium" style={{ color: 'var(--label-text)' }}>
                            Last Name *
                          </label>
                          <input
                            type="text"
                            name="lastName"
                            id="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            className={`mt-1 block w-full rounded-md shadow-sm focus:ring-primary-color focus:border-primary-color sm:text-sm ${
                              errors.lastName ? 'border-error-color' : 'border-border-color'
                            }`}
                            style={{ backgroundColor: 'var(--input-bg)', color: 'var(--input-text)', borderColor: 'var(--border-color)' }}
                          />
                          {errors.lastName && (
                            <p className="mt-2 text-sm" style={{ color: 'var(--error-color)' }}>
                              {errors.lastName}
                            </p>
                          )}
                        </div>
                        <div className="sm:col-span-3">
                          <label htmlFor="ssn" className="block text-sm font-medium" style={{ color: 'var(--label-text)' }}>
                            Social Security Number *
                          </label>
                          <input
                            type="text"
                            name="ssn"
                            id="ssn"
                            value={formData.ssn}
                            onChange={(e) => {
                              const val = e.target.value.replace(/\D/g, '');
                              let formatted = val;
                              if (val.length > 3) formatted = `${val.slice(0, 3)}-${val.slice(3, 5)}`;
                              if (val.length > 5) formatted += `-${val.slice(5, 9)}`;
                              handleChange({ target: { name: 'ssn', value: formatted } });
                            }}
                            placeholder="XXX-XX-XXXX"
                            maxLength="11"
                            className={`mt-1 block w-full rounded-md shadow-sm focus:ring-primary-color focus:border-primary-color sm:text-sm ${
                              errors.ssn ? 'border-error-color' : 'border-border-color'
                            }`}
                            style={{ backgroundColor: 'var(--input-bg)', color: 'var(--input-text)', borderColor: 'var(--border-color)' }}
                          />
                          {errors.ssn && (
                            <p className="mt-2 text-sm" style={{ color: 'var(--error-color)' }}>
                              {errors.ssn}
                            </p>
                          )}
                        </div>
                        <div className="sm:col-span-3">
                          <label htmlFor="ssnConfirm" className="block text-sm font-medium" style={{ color: 'var(--label-text)' }}>
                            Confirm SSN *
                          </label>
                          <input
                            type="text"
                            name="ssnConfirm"
                            id="ssnConfirm"
                            value={formData.ssnConfirm}
                            onChange={(e) => {
                              const val = e.target.value.replace(/\D/g, '');
                              let formatted = val;
                              if (val.length > 3) formatted = `${val.slice(0, 3)}-${val.slice(3, 5)}`;
                              if (val.length > 5) formatted += `-${val.slice(5, 9)}`;
                              handleChange({ target: { name: 'ssnConfirm', value: formatted } });
                            }}
                            placeholder="XXX-XX-XXXX"
                            maxLength="11"
                            className={`mt-1 block w-full rounded-md shadow-sm focus:ring-primary-color focus:border-primary-color sm:text-sm ${
                              errors.ssnConfirm ? 'border-error-color' : 'border-border-color'
                            }`}
                            style={{ backgroundColor: 'var(--input-bg)', color: 'var(--input-text)', borderColor: 'var(--border-color)' }}
                          />
                          {errors.ssnConfirm && (
                            <p className="mt-2 text-sm" style={{ color: 'var(--error-color)' }}>
                              {errors.ssnConfirm}
                            </p>
                          )}
                        </div>
                        <div className="sm:col-span-6">
                          <label className="block text-sm font-medium" style={{ color: 'var(--label-text)' }}>
                            Date of Birth *
                          </label>
                          <div className="mt-1 grid grid-cols-3 gap-3">
                            <div>
                              <select
                                name="birthDate.month"
                                value={formData.birthDate.month}
                                onChange={handleDateChange}
                                className={`block w-full rounded-md shadow-sm focus:ring-primary-color focus:border-primary-color sm:text-sm ${
                                  errors.birthDate ? 'border-error-color' : 'border-border-color'
                                }`}
                                style={{ backgroundColor: 'var(--input-bg)', color: 'var(--input-text)', borderColor: 'var(--border-color)' }}
                              >
                                <option value="">Month</option>
                                {Array.from({ length: 12 }, (_, i) => (
                                  <option key={i + 1} value={String(i + 1).padStart(2, '0')}>
                                    {new Date(0, i).toLocaleString('default', { month: 'long' })}
                                  </option>
                                ))}
                              </select>
                            </div>
                            <div>
                              <select
                                name="birthDate.day"
                                value={formData.birthDate.day}
                                onChange={handleDateChange}
                                className={`block w-full rounded-md shadow-sm focus:ring-primary-color focus:border-primary-color sm:text-sm ${
                                  errors.birthDate ? 'border-error-color' : 'border-border-color'
                                }`}
                                style={{ backgroundColor: 'var(--input-bg)', color: 'var(--input-text)', borderColor: 'var(--border-color)' }}
                              >
                                <option value="">Day</option>
                                {Array.from({ length: 31 }, (_, i) => (
                                  <option key={i + 1} value={String(i + 1).padStart(2, '0')}>
                                    {i + 1}
                                  </option>
                                ))}
                              </select>
                            </div>
                            <div>
                              <select
                                name="birthDate.year"
                                value={formData.birthDate.year}
                                onChange={handleDateChange}
                                className={`block w-full rounded-md shadow-sm focus:ring-primary-color focus:border-primary-color sm:text-sm ${
                                  errors.birthDate ? 'border-error-color' : 'border-border-color'
                                }`}
                                style={{ backgroundColor: 'var(--input-bg)', color: 'var(--input-text)', borderColor: 'var(--border-color)' }}
                              >
                                <option value="">Year</option>
                                {Array.from({ length: 100 }, (_, i) => (
                                  <option key={i} value={new Date().getFullYear() - i}>
                                    {new Date().getFullYear() - i}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>
                          {errors.birthDate && (
                            <p className="mt-2 text-sm" style={{ color: 'var(--error-color)' }}>
                              {errors.birthDate}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Contact Information */}
                {currentStep === 2 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-lg font-medium mb-4" style={{ color: 'var(--text-color)' }}>
                        Contact Information
                      </h2>
                      <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                        <div className="sm:col-span-4">
                          <label htmlFor="address" className="block text-sm font-medium" style={{ color: 'var(--label-text)' }}>
                            Street Address *
                          </label>
                          <input
                            type="text"
                            name="address"
                            id="address"
                            value={formData.address}
                            onChange={handleChange}
                            className={`mt-1 block w-full rounded-md shadow-sm focus:ring-primary-color focus:border-primary-color sm:text-sm ${
                              errors.address ? 'border-error-color' : 'border-border-color'
                            }`}
                            style={{ backgroundColor: 'var(--input-bg)', color: 'var(--input-text)', borderColor: 'var(--border-color)' }}
                          />
                          {errors.address && (
                            <p className="mt-2 text-sm" style={{ color: 'var(--error-color)' }}>
                              {errors.address}
                            </p>
                          )}
                        </div>
                        <div className="sm:col-span-2">
                          <label htmlFor="city" className="block text-sm font-medium" style={{ color: 'var(--label-text)' }}>
                            City *
                          </label>
                          <input
                            type="text"
                            name="city"
                            id="city"
                            value={formData.city}
                            onChange={handleChange}
                            className={`mt-1 block w-full rounded-md shadow-sm focus:ring-primary-color focus:border-primary-color sm:text-sm ${
                              errors.city ? 'border-error-color' : 'border-border-color'
                            }`}
                            style={{ backgroundColor: 'var(--input-bg)', color: 'var(--input-text)', borderColor: 'var(--border-color)' }}
                          />
                          {errors.city && (
                            <p className="mt-2 text-sm" style={{ color: 'var(--error-color)' }}>
                              {errors.city}
                            </p>
                          )}
                        </div>
                        <div className="sm:col-span-2">
                          <label htmlFor="state" className="block text-sm font-medium" style={{ color: 'var(--label-text)' }}>
                            State *
                          </label>
                          <input
                            type="text"
                            name="state"
                            id="state"
                            value={formData.state}
                            onChange={handleChange}
                            className={`mt-1 block w-full rounded-md shadow-sm focus:ring-primary-color focus:border-primary-color sm:text-sm ${
                              errors.state ? 'border-error-color' : 'border-border-color'
                            }`}
                            style={{ backgroundColor: 'var(--input-bg)', color: 'var(--input-text)', borderColor: 'var(--border-color)' }}
                          />
                          {errors.state && (
                            <p className="mt-2 text-sm" style={{ color: 'var(--error-color)' }}>
                              {errors.state}
                            </p>
                          )}
                        </div>
                        <div className="sm:col-span-2">
                          <label htmlFor="zip" className="block text-sm font-medium" style={{ color: 'var(--label-text)' }}>
                            ZIP Code *
                          </label>
                          <input
                            type="text"
                            name="zip"
                            id="zip"
                            value={formData.zip}
                            onChange={(e) => {
                              const val = e.target.value.replace(/\D/g, '').slice(0, 5);
                              handleChange({ target: { name: 'zip', value: val } });
                            }}
                            className={`mt-1 block w-full rounded-md shadow-sm focus:ring-primary-color focus:border-primary-color sm:text-sm ${
                              errors.zip ? 'border-error-color' : 'border-border-color'
                            }`}
                            style={{ backgroundColor: 'var(--input-bg)', color: 'var(--input-text)', borderColor: 'var(--border-color)' }}
                          />
                          {errors.zip && (
                            <p className="mt-2 text-sm" style={{ color: 'var(--error-color)' }}>
                              {errors.zip}
                            </p>
                          )}
                        </div>
                        <div className="sm:col-span-3">
                          <label htmlFor="phone" className="block text-sm font-medium" style={{ color: 'var(--label-text)' }}>
                            Phone Number *
                          </label>
                          <div className="mt-1 flex rounded-md shadow-sm">
                            <span
                              className="inline-flex items-center rounded-l-md border border-r-0 px-3 text-sm"
                              style={{ backgroundColor: 'var(--secondary-color)', color: 'var(--label-text)', borderColor: 'var(--border-color)' }}
                            >
                              (
                              <input
                                type="text"
                                name="phone.area"
                                value={formData.phone.area}
                                onChange={handlePhoneChange}
                                maxLength="3"
                                className="w-8 border-0 bg-transparent p-0 focus:ring-0"
                                style={{ color: 'var(--input-text)' }}
                                placeholder="000"
                              />
                              )
                            </span>
                            <input
                              type="text"
                              name="phone.number"
                              value={formData.phone.number}
                              onChange={handlePhoneChange}
                              className={`block w-full min-w-0 flex-1 rounded-none rounded-r-md shadow-sm focus:ring-primary-color focus:border-primary-color sm:text-sm ${
                                errors.phone ? 'border-error-color' : 'border-border-color'
                              }`}
                              style={{ backgroundColor: 'var(--input-bg)', color: 'var(--input-text)', borderColor: 'var(--border-color)' }}
                              placeholder="000-0000"
                            />
                          </div>
                          {errors.phone && (
                            <p className="mt-2 text-sm" style={{ color: 'var(--error-color)' }}>
                              {errors.phone}
                            </p>
                          )}
                        </div>
                        <div className="sm:col-span-3">
                          <label htmlFor="email" className="block text-sm font-medium" style={{ color: 'var(--label-text)' }}>
                            Email Address *
                          </label>
                          <input
                            type="email"
                            name="email"
                            id="email"
                            value={formData.email}
                            onChange={handleChange}
                            className={`mt-1 block w-full rounded-md shadow-sm focus:ring-primary-color focus:border-primary-color sm:text-sm ${
                              errors.email ? 'border-error-color' : 'border-border-color'
                            }`}
                            style={{ backgroundColor: 'var(--input-bg)', color: 'var(--input-text)', borderColor: 'var(--border-color)' }}
                          />
                          {errors.email && (
                            <p className="mt-2 text-sm" style={{ color: 'var(--error-color)' }}>
                              {errors.email}
                            </p>
                          )}
                        </div>
                        <div className="sm:col-span-6">
                          <label className="block text-sm font-medium" style={{ color: 'var(--label-text)' }}>
                            Is your mailing address the same as your physical address? *
                          </label>
                          <div className="mt-1 space-y-2">
                            <div className="flex items-center">
                              <input
                                id="sameMailingAddress-yes"
                                name="sameMailingAddress"
                                type="radio"
                                value="Yes"
                                checked={formData.sameMailingAddress === 'Yes'}
                                onChange={handleChange}
                                className="h-4 w-4 text-primary-color focus:ring-primary-color"
                              />
                              <label htmlFor="sameMailingAddress-yes" className="ml-3 block text-sm font-medium" style={{ color: 'var(--label-text)' }}>
                                Yes
                              </label>
                            </div>
                            <div className="flex items-center">
                              <input
                                id="sameMailingAddress-no"
                                name="sameMailingAddress"
                                type="radio"
                                value="No"
                                checked={formData.sameMailingAddress === 'No'}
                                onChange={handleChange}
                                className="h-4 w-4 text-primary-color focus:ring-primary-color"
                              />
                              <label htmlFor="sameMailingAddress-no" className="ml-3 block text-sm font-medium" style={{ color: 'var(--label-text)' }}>
                                No
                              </label>
                            </div>
                          </div>
                        </div>
                        {formData.sameMailingAddress === 'No' && (
                          <>
                            <div className="sm:col-span-4">
                              <label htmlFor="mailingAddress" className="block text-sm font-medium" style={{ color: 'var(--label-text)' }}>
                                Mailing Address *
                              </label>
                              <input
                                type="text"
                                name="mailingAddress"
                                id="mailingAddress"
                                value={formData.mailingAddress}
                                onChange={handleChange}
                                className="mt-1 block w-full rounded-md shadow-sm focus:ring-primary-color focus:border-primary-color sm:text-sm"
                                style={{ backgroundColor: 'var(--input-bg)', color: 'var(--input-text)', borderColor: 'var(--border-color)' }}
                              />
                            </div>
                            <div className="sm:col-span-2">
                              <label htmlFor="mailingCity" className="block text-sm font-medium" style={{ color: 'var(--label-text)' }}>
                                Mailing City *
                              </label>
                              <input
                                type="text"
                                name="mailingCity"
                                id="mailingCity"
                                value={formData.mailingCity}
                                onChange={handleChange}
                                className="mt-1 block w-full rounded-md shadow-sm focus:ring-primary-color focus:border-primary-color sm:text-sm"
                                style={{ backgroundColor: 'var(--input-bg)', color: 'var(--input-text)', borderColor: 'var(--border-color)' }}
                              />
                            </div>
                            <div className="sm:col-span-2">
                              <label htmlFor="mailingState" className="block text-sm font-medium" style={{ color: 'var(--label-text)' }}>
                                Mailing State *
                              </label>
                              <input
                                type="text"
                                name="mailingState"
                                id="mailingState"
                                value={formData.mailingState}
                                onChange={handleChange}
                                className="mt-1 block w-full rounded-md shadow-sm focus:ring-primary-color focus:border-primary-color sm:text-sm"
                                style={{ backgroundColor: 'var(--input-bg)', color: 'var(--input-text)', borderColor: 'var(--border-color)' }}
                              />
                            </div>
                            <div className="sm:col-span-2">
                              <label htmlFor="mailingZip" className="block text-sm font-medium" style={{ color: 'var(--label-text)' }}>
                                Mailing ZIP Code *
                              </label>
                              <input
                                type="text"
                                name="mailingZip"
                                id="mailingZip"
                                value={formData.mailingZip}
                                onChange={(e) => {
                                  const val = e.target.value.replace(/\D/g, '').slice(0, 5);
                                  handleChange({ target: { name: 'mailingZip', value: val } });
                                }}
                                className="mt-1 block w-full rounded-md shadow-sm focus:ring-primary-color focus:border-primary-color sm:text-sm"
                                style={{ backgroundColor: 'var(--input-bg)', color: 'var(--input-text)', borderColor: 'var(--border-color)' }}
                              />
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Disability Information */}
                {currentStep === 3 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-lg font-medium mb-4" style={{ color: 'var(--text-color)' }}>
                        Disability Information
                      </h2>
                      <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                        <div className="sm:col-span-6">
                          <label className="block text-sm font-medium" style={{ color: 'var(--label-text)' }}>
                            Are you unable to work because of your medical condition? *
                          </label>
                          <div className="mt-1 space-y-2">
                            <div className="flex items-center">
                              <input
                                id="unableToWork-yes"
                                name="unableToWork"
                                type="radio"
                                value="Yes"
                                checked={formData.unableToWork === 'Yes'}
                                onChange={handleChange}
                                className="h-4 w-4 text-primary-color focus:ring-primary-color"
                              />
                              <label htmlFor="unableToWork-yes" className="ml-3 block text-sm font-medium" style={{ color: 'var(--label-text)' }}>
                                Yes
                              </label>
                            </div>
                            <div className="flex items-center">
                              <input
                                id="unableToWork-no"
                                name="unableToWork"
                                type="radio"
                                value="No"
                                checked={formData.unableToWork === 'No'}
                                onChange={handleChange}
                                className="h-4 w-4 text-primary-color focus:ring-primary-color"
                              />
                              <label htmlFor="unableToWork-no" className="ml-3 block text-sm font-medium" style={{ color: 'var(--label-text)' }}>
                                No
                              </label>
                            </div>
                          </div>
                        </div>
                        {formData.unableToWork === 'Yes' && (
                          <div className="sm:col-span-6">
                            <label className="block text-sm font-medium" style={{ color: 'var(--label-text)' }}>
                              Date you became unable to work *
                            </label>
                            <div className="mt-1 grid grid-cols-3 gap-3">
                              <div>
                                <select
                                  name="unableToWorkSince.month"
                                  value={formData.unableToWorkSince.month}
                                  onChange={handleDateChange}
                                  className={`block w-full rounded-md shadow-sm focus:ring-primary-color focus:border-primary-color sm:text-sm ${
                                    errors.unableToWorkSince ? 'border-error-color' : 'border-border-color'
                                  }`}
                                  style={{ backgroundColor: 'var(--input-bg)', color: 'var(--input-text)', borderColor: 'var(--border-color)' }}
                                >
                                  <option value="">Month</option>
                                  {Array.from({ length: 12 }, (_, i) => (
                                    <option key={i + 1} value={String(i + 1).padStart(2, '0')}>
                                      {new Date(0, i).toLocaleString('default', { month: 'long' })}
                                    </option>
                                  ))}
                                </select>
                              </div>
                              <div>
                                <select
                                  name="unableToWorkSince.day"
                                  value={formData.unableToWorkSince.day}
                                  onChange={handleDateChange}
                                  className={`block w-full rounded-md shadow-sm focus:ring-primary-color focus:border-primary-color sm:text-sm ${
                                    errors.unableToWorkSince ? 'border-error-color' : 'border-border-color'
                                  }`}
                                  style={{ backgroundColor: 'var(--input-bg)', color: 'var(--input-text)', borderColor: 'var(--border-color)' }}
                                >
                                  <option value="">Day</option>
                                  {Array.from({ length: 31 }, (_, i) => (
                                    <option key={i + 1} value={String(i + 1).padStart(2, '0')}>
                                      {i + 1}
                                    </option>
                                  ))}
                                </select>
                              </div>
                              <div>
                                <select
                                  name="unableToWorkSince.year"
                                  value={formData.unableToWorkSince.year}
                                  onChange={handleDateChange}
                                  className={`block w-full rounded-md shadow-sm focus:ring-primary-color focus:border-primary-color sm:text-sm ${
                                    errors.unableToWorkSince ? 'border-error-color' : 'border-border-color'
                                  }`}
                                  style={{ backgroundColor: 'var(--input-bg)', color: 'var(--input-text)', borderColor: 'var(--border-color)' }}
                                >
                                  <option value="">Year</option>
                                  {Array.from({ length: 100 }, (_, i) => (
                                    <option key={i} value={new Date().getFullYear() - i}>
                                      {new Date().getFullYear() - i}
                                    </option>
                                  ))}
                                </select>
                              </div>
                            </div>
                            {errors.unableToWorkSince && (
                              <p className="mt-2 text-sm" style={{ color: 'var(--error-color)' }}>
                                {errors.unableToWorkSince}
                              </p>
                            )}
                          </div>
                        )}
                        <div className="sm:col-span-6">
                          <label className="block text-sm font-medium" style={{ color: 'var(--label-text)' }}>
                            Are you currently working? *
                          </label>
                          <div className="mt-1 space-y-2">
                            <div className="flex items-center">
                              <input
                                id="isCurrentlyWorking-yes"
                                name="isCurrentlyWorking"
                                type="radio"
                                value="Yes"
                                checked={formData.isCurrentlyWorking === 'Yes'}
                                onChange={handleChange}
                                className="h-4 w-4 text-primary-color focus:ring-primary-color"
                              />
                              <label htmlFor="isCurrentlyWorking-yes" className="ml-3 block text-sm font-medium" style={{ color: 'var(--label-text)' }}>
                                Yes
                              </label>
                            </div>
                            <div className="flex items-center">
                              <input
                                id="isCurrentlyWorking-no"
                                name="isCurrentlyWorking"
                                type="radio"
                                value="No"
                                checked={formData.isCurrentlyWorking === 'No'}
                                onChange={handleChange}
                                className="h-4 w-4 text-primary-color focus:ring-primary-color"
                              />
                              <label htmlFor="isCurrentlyWorking-no" className="ml-3 block text-sm font-medium" style={{ color: 'var(--label-text)' }}>
                                No
                              </label>
                            </div>
                          </div>
                        </div>
                        {formData.isCurrentlyWorking === 'No' && (
                          <div className="sm:col-span-6">
                            <label className="block text-sm font-medium" style={{ color: 'var(--label-text)' }}>
                              Last date you worked
                            </label>
                            <div className="mt-1 grid grid-cols-3 gap-3">
                              <div>
                                <select
                                  name="lastWorked.month"
                                  value={formData.lastWorked.month}
                                  onChange={handleDateChange}
                                  className={`block w-full rounded-md shadow-sm focus:ring-primary-color focus:border-primary-color sm:text-sm ${
                                    errors.lastWorked ? 'border-error-color' : 'border-border-color'
                                  }`}
                                  style={{ backgroundColor: 'var(--input-bg)', color: 'var(--input-text)', borderColor: 'var(--border-color)' }}
                                >
                                  <option value="">Month</option>
                                  {Array.from({ length: 12 }, (_, i) => (
                                    <option key={i + 1} value={String(i + 1).padStart(2, '0')}>
                                      {new Date(0, i).toLocaleString('default', { month: 'long' })}
                                    </option>
                                  ))}
                                </select>
                              </div>
                              <div>
                                <select
                                  name="lastWorked.day"
                                  value={formData.lastWorked.day}
                                  onChange={handleDateChange}
                                  className={`block w-full rounded-md shadow-sm focus:ring-primary-color focus:border-primary-color sm:text-sm ${
                                    errors.lastWorked ? 'border-error-color' : 'border-border-color'
                                  }`}
                                  style={{ backgroundColor: 'var(--input-bg)', color: 'var(--input-text)', borderColor: 'var(--border-color)' }}
                                >
                                  <option value="">Day</option>
                                  {Array.from({ length: 31 }, (_, i) => (
                                    <option key={i + 1} value={String(i + 1).padStart(2, '0')}>
                                      {i + 1}
                                    </option>
                                  ))}
                                </select>
                              </div>
                              <div>
                                <select
                                  name="lastWorked.year"
                                  value={formData.lastWorked.year}
                                  onChange={handleDateChange}
                                  className={`block w-full rounded-md shadow-sm focus:ring-primary-color focus:border-primary-color sm:text-sm ${
                                    errors.lastWorked ? 'border-error-color' : 'border-border-color'
                                  }`}
                                  style={{ backgroundColor: 'var(--input-bg)', color: 'var(--input-text)', borderColor: 'var(--border-color)' }}
                                >
                                  <option value="">Year</option>
                                  {Array.from({ length: 100 }, (_, i) => (
                                    <option key={i} value={new Date().getFullYear() - i}>
                                      {new Date().getFullYear() - i}
                                    </option>
                                  ))}
                                </select>
                              </div>
                            </div>
                            {errors.lastWorked && (
                              <p className="mt-2 text-sm" style={{ color: 'var(--error-color)' }}>
                                {errors.lastWorked}
                              </p>
                            )}
                          </div>
                        )}
                        <div className="sm:col-span-6">
                          <label htmlFor="lastEmployerName" className="block text-sm font-medium" style={{ color: 'var(--label-text)' }}>
                            Last Employer Name
                          </label>
                          <input
                            type="text"
                            name="lastEmployerName"
                            id="lastEmployerName"
                            value={formData.lastEmployerName}
                            onChange={handleChange}
                            className="mt-1 block w-full rounded-md shadow-sm focus:ring-primary-color focus:border-primary-color sm:text-sm"
                            style={{ backgroundColor: 'var(--input-bg)', color: 'var(--input-text)', borderColor: 'var(--border-color)' }}
                          />
                        </div>
                        <div className="sm:col-span-6">
                          <label htmlFor="lastEmployerAddress" className="block text-sm font-medium" style={{ color: 'var(--label-text)' }}>
                            Last Employer Address
                          </label>
                          <input
                            type="text"
                            name="lastEmployerAddress"
                            id="lastEmployerAddress"
                            value={formData.lastEmployerAddress}
                            onChange={handleChange}
                            className="mt-1 block w-full rounded-md shadow-sm focus:ring-primary-color focus:border-primary-color sm:text-sm"
                            style={{ backgroundColor: 'var(--input-bg)', color: 'var(--input-text)', borderColor: 'var(--border-color)' }}
                          />
                        </div>
                        <div className="sm:col-span-6">
                          <label htmlFor="doctorName" className="block text-sm font-medium" style={{ color: 'var(--label-text)' }}>
                            Doctor's Name *
                          </label>
                          <input
                            type="text"
                            name="doctorName"
                            id="doctorName"
                            value={formData.doctorName}
                            onChange={handleChange}
                            className={`mt-1 block w-full rounded-md shadow-sm focus:ring-primary-color focus:border-primary-color sm:text-sm ${
                              errors.doctorName ? 'border-error-color' : 'border-border-color'
                            }`}
                            style={{ backgroundColor: 'var(--input-bg)', color: 'var(--input-text)', borderColor: 'var(--border-color)' }}
                          />
                          {errors.doctorName && (
                            <p className="mt-2 text-sm" style={{ color: 'var(--error-color)' }}>
                              {errors.doctorName}
                            </p>
                          )}
                        </div>
                        <div className="sm:col-span-6">
                          <label htmlFor="doctorAddress" className="block text-sm font-medium" style={{ color: 'var(--label-text)' }}>
                            Doctor's Address *
                          </label>
                          <input
                            type="text"
                            name="doctorAddress"
                            id="doctorAddress"
                            value={formData.doctorAddress}
                            onChange={handleChange}
                            className={`mt-1 block w-full rounded-md shadow-sm focus:ring-primary-color focus:border-primary-color sm:text-sm ${
                              errors.doctorAddress ? 'border-error-color' : 'border-border-color'
                            }`}
                            style={{ backgroundColor: 'var(--input-bg)', color: 'var(--input-text)', borderColor: 'var(--border-color)' }}
                          />
                          {errors.doctorAddress && (
                            <p className="mt-2 text-sm" style={{ color: 'var(--error-color)' }}>
                              {errors.doctorAddress}
                            </p>
                          )}
                        </div>
                        <div className="sm:col-span-3">
                          <label htmlFor="doctorPhone" className="block text-sm font-medium" style={{ color: 'var(--label-text)' }}>
                            Doctor's Phone Number *
                          </label>
                          <div className="mt-1 flex rounded-md shadow-sm">
                            <span
                              className="inline-flex items-center rounded-l-md border border-r-0 px-3 text-sm"
                              style={{ backgroundColor: 'var(--secondary-color)', color: 'var(--label-text)', borderColor: 'var(--border-color)' }}
                            >
                              (
                              <input
                                type="text"
                                name="doctorPhone.area"
                                value={formData.doctorPhone.area}
                                onChange={handlePhoneChange}
                                maxLength="3"
                                className="w-8 border-0 bg-transparent p-0 focus:ring-0"
                                style={{ color: 'var(--input-text)' }}
                                placeholder="000"
                              />
                              )
                            </span>
                            <input
                              type="text"
                              name="doctorPhone.number"
                              value={formData.doctorPhone.number}
                              onChange={handlePhoneChange}
                              className={`block w-full min-w-0 flex-1 rounded-none rounded-r-md shadow-sm focus:ring-primary-color focus:border-primary-color sm:text-sm ${
                                errors.doctorPhone ? 'border-error-color' : 'border-border-color'
                              }`}
                              style={{ backgroundColor: 'var(--input-bg)', color: 'var(--input-text)', borderColor: 'var(--border-color)' }}
                              placeholder="000-0000"
                            />
                          </div>
                          {errors.doctorPhone && (
                            <p className="mt-2 text-sm" style={{ color: 'var(--error-color)' }}>
                              {errors.doctorPhone}
                            </p>
                          )}
                        </div>
                        <div className="sm:col-span-6">
                          <label htmlFor="medicalConditions" className="block text-sm font-medium" style={{ color: 'var(--label-text)' }}>
                            Medical Conditions Limiting Your Ability to Work *
                          </label>
                          <textarea
                            id="medicalConditions"
                            name="medicalConditions"
                            rows={3}
                            value={formData.medicalConditions}
                            onChange={handleChange}
                            className="mt-1 block w-full rounded-md shadow-sm focus:ring-primary-color focus:border-primary-color sm:text-sm"
                            style={{ backgroundColor: 'var(--input-bg)', color: 'var(--input-text)', borderColor: 'var(--border-color)' }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 4: Review and Submit */}
                {currentStep === 4 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-lg font-medium mb-4" style={{ color: 'var(--text-color)' }}>
                        Review Your Information
                      </h2>

                      <div className="p-4 rounded-lg mb-6" style={{ backgroundColor: 'var(--secondary-color)' }}>
                        <h3 className="text-md font-medium mb-3" style={{ color: 'var(--text-color)' }}>
                          Personal Information
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm" style={{ color: 'var(--label-text)' }}>
                              Full Name
                            </p>
                            <p className="text-sm font-medium" style={{ color: 'var(--text-color)' }}>
                              {formData.firstName} {formData.middleName} {formData.lastName}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm" style={{ color: 'var(--label-text)' }}>
                              SSN
                            </p>
                            <p className="text-sm font-medium" style={{ color: 'var(--text-color)' }}>
                              {formData.ssn}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm" style={{ color: 'var(--label-text)' }}>
                              Date of Birth
                            </p>
                            <p className="text-sm font-medium" style={{ color: 'var(--text-color)' }}>
                              {formData.birthDate.month}/{formData.birthDate.day}/{formData.birthDate.year}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 rounded-lg mb-6" style={{ backgroundColor: 'var(--secondary-color)' }}>
                        <h3 className="text-md font-medium mb-3" style={{ color: 'var(--text-color)' }}>
                          Contact Information
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm" style={{ color: 'var(--label-text)' }}>
                              Address
                            </p>
                            <p className="text-sm font-medium" style={{ color: 'var(--text-color)' }}>
                              {formData.address}, {formData.city}, {formData.state} {formData.zip}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm" style={{ color: 'var(--label-text)' }}>
                              Phone
                            </p>
                            <p className="text-sm font-medium" style={{ color: 'var(--text-color)' }}>
                              ({formData.phone.area}) {formData.phone.number}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm" style={{ color: 'var(--label-text)' }}>
                              Email
                            </p>
                            <p className="text-sm font-medium" style={{ color: 'var(--text-color)' }}>
                              {formData.email}
                            </p>
                          </div>
                          {formData.sameMailingAddress === 'No' && (
                            <div>
                              <p className="text-sm" style={{ color: 'var(--label-text)' }}>
                                Mailing Address
                              </p>
                              <p className="text-sm font-medium" style={{ color: 'var(--text-color)' }}>
                                {formData.mailingAddress}, {formData.mailingCity}, {formData.mailingState} {formData.mailingZip}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="p-4 rounded-lg mb-6" style={{ backgroundColor: 'var(--secondary-color)' }}>
                        <h3 className="text-md font-medium mb-3" style={{ color: 'var(--text-color)' }}>
                          Disability Information
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm" style={{ color: 'var(--label-text)' }}>
                              Unable to Work
                            </p>
                            <p className="text-sm font-medium" style={{ color: 'var(--text-color)' }}>
                              {formData.unableToWork}
                            </p>
                          </div>
                          {formData.unableToWork === 'Yes' && (
                            <div>
                              <p className="text-sm" style={{ color: 'var(--label-text)' }}>
                                Date Unable to Work
                              </p>
                              <p className="text-sm font-medium" style={{ color: 'var(--text-color)' }}>
                                {formData.unableToWorkSince.month}/{formData.unableToWorkSince.day}/{formData.unableToWorkSince.year}
                              </p>
                            </div>
                          )}
                          <div>
                            <p className="text-sm" style={{ color: 'var(--label-text)' }}>
                              Currently Working
                            </p>
                            <p className="text-sm font-medium" style={{ color: 'var(--text-color)' }}>
                              {formData.isCurrentlyWorking}
                            </p>
                          </div>
                          {formData.isCurrentlyWorking === 'No' && (
                            <div>
                              <p className="text-sm" style={{ color: 'var(--label-text)' }}>
                                Last Worked Date
                              </p>
                              <p className="text-sm font-medium" style={{ color: 'var(--text-color)' }}>
                                {formData.lastWorked.month}/{formData.lastWorked.day}/{formData.lastWorked.year}
                              </p>
                            </div>
                          )}
                          <div>
                            <p className="text-sm" style={{ color: 'var(--label-text)' }}>
                              Doctor's Name
                            </p>
                            <p className="text-sm font-medium" style={{ color: 'var(--text-color)' }}>
                              {formData.doctorName}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm" style={{ color: 'var(--label-text)' }}>
                              Doctor's Phone
                            </p>
                            <p className="text-sm font-medium" style={{ color: 'var(--text-color)' }}>
                              ({formData.doctorPhone.area}) {formData.doctorPhone.number}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 rounded-lg" style={{ backgroundColor: 'var(--secondary-color)' }}>
                        <h3 className="text-md font-medium mb-3" style={{ color: 'var(--text-color)' }}>
                          Signature
                        </h3>
                        <div className="border-2 border-dashed rounded-lg p-4 h-32 mb-4 flex items-center justify-center" style={{ borderColor: 'var(--border-color)' }}>
                          <SignatureCanvas
                            ref={sigCanvas}
                            penColor={theme === 'light' ? 'black' : 'white'}
                            canvasProps={{ className: 'w-full h-full', style: { backgroundColor: 'var(--card-bg)' } }}
                          />
                        </div>
                        <div className="flex justify-between mb-4">
                          <button
                            type="button"
                            onClick={clearSignature}
                            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-text-color bg-error-bg hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-error-color"
                          >
                            Clear Signature
                          </button>
                          <button
                            type="button"
                            onClick={saveSignature}
                            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-text-color bg-primary-color hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-color"
                          >
                            Save Signature
                          </button>
                        </div>
                        {errors.signature && (
                          <p className="mt-2 text-sm" style={{ color: 'var(--error-color)' }}>
                            {errors.signature}
                          </p>
                        )}
                        <div className="mb-4">
                          <label className="block text-sm font-medium" style={{ color: 'var(--label-text)' }}>
                            Today's Date *
                          </label>
                          <div className="mt-1 grid grid-cols-3 gap-3">
                            <div>
                              <select
                                name="signatureDate.month"
                                value={formData.signatureDate.month}
                                onChange={handleDateChange}
                                className={`block w-full rounded-md shadow-sm focus:ring-primary-color focus:border-primary-color sm:text-sm ${
                                  errors.signatureDate ? 'border-error-color' : 'border-border-color'
                                }`}
                                style={{ backgroundColor: 'var(--input-bg)', color: 'var(--input-text)', borderColor: 'var(--border-color)' }}
                              >
                                <option value="">Month</option>
                                {Array.from({ length: 12 }, (_, i) => (
                                  <option key={i + 1} value={String(i + 1).padStart(2, '0')}>
                                    {new Date(0, i).toLocaleString('default', { month: 'long' })}
                                  </option>
                                ))}
                              </select>
                            </div>
                            <div>
                              <select
                                name="signatureDate.day"
                                value={formData.signatureDate.day}
                                onChange={handleDateChange}
                                className={`block w-full rounded-md shadow-sm focus:ring-primary-color focus:border-primary-color sm:text-sm ${
                                  errors.signatureDate ? 'border-error-color' : 'border-border-color'
                                }`}
                                style={{ backgroundColor: 'var(--input-bg)', color: 'var(--input-text)', borderColor: 'var(--border-color)' }}
                              >
                                <option value="">Day</option>
                                {Array.from({ length: 31 }, (_, i) => (
                                  <option key={i + 1} value={String(i + 1).padStart(2, '0')}>
                                    {i + 1}
                                  </option>
                                ))}
                              </select>
                            </div>
                            <div>
                              <select
                                name="signatureDate.year"
                                value={formData.signatureDate.year}
                                onChange={handleDateChange}
                                className={`block w-full rounded-md shadow-sm focus:ring-primary-color focus:border-primary-color sm:text-sm ${
                                  errors.signatureDate ? 'border-error-color' : 'border-border-color'
                                }`}
                                style={{ backgroundColor: 'var(--input-bg)', color: 'var(--input-text)', borderColor: 'var(--border-color)' }}
                              >
                                <option value="">Year</option>
                                {Array.from({ length: 10 }, (_, i) => (
                                  <option key={i} value={new Date().getFullYear() - i}>
                                    {new Date().getFullYear() - i}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>
                          {errors.signatureDate && (
                            <p className="mt-2 text-sm" style={{ color: 'var(--error-color)' }}>
                              {errors.signatureDate}
                            </p>
                          )}
                        </div>
                        <div className="mt-4">
                          <label className="flex items-start">
                            <input
                              type="checkbox"
                              name="signatureConsent"
                              checked={formData.signatureConsent}
                              onChange={handleChange}
                              className="h-4 w-4 rounded border-border-color text-primary-color focus:ring-primary-color mt-0.5"
                            />
                            <span className="ml-3 block text-sm" style={{ color: 'var(--label-text)' }}>
                              I certify that all information on this form is correct and complete to the best of my knowledge. *
                            </span>
                          </label>
                          {errors.signatureConsent && (
                            <p className="mt-2 text-sm" style={{ color: 'var(--error-color)' }}>
                              {errors.signatureConsent}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex justify-between pt-6 border-t" style={{ borderColor: 'var(--border-color)' }}>
                  {currentStep > 1 ? (
                    <button
                      type="button"
                      onClick={handleBack}
                      className="inline-flex items-center px-4 py-2 border shadow-sm text-sm font-medium rounded-md text-text-color bg-card-bg hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-color"
                      style={{ borderColor: 'var(--border-color)' }}
                    >
                      <ArrowLeft className="-ml-1 mr-2 h-5 w-5" />
                      Back
                    </button>
                  ) : (
                    <div></div>
                  )}
                  {currentStep < 4 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-text-color bg-primary-color hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-color"
                    >
                      Next
                      <ArrowRight className="-mr-1 ml-2 h-5 w-5" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-text-color bg-primary-color hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-color disabled:opacity-75"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="animate-spin -ml-1 mr-2 h-5 w-5" />
                          Submitting...
                        </>
                      ) : (
                        'Submit Application'
                      )}
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DisabilityForm;
