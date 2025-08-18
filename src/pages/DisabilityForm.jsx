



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

      // const response = await fetch(
      //   'https://api.jotform.com/form/252101421160436/submissions?apiKey=07c05b71d9b676d89fe92feaa1b77979',
      //   {
      //     method: 'POST',
      //     body: formData,
      //     headers: {
      //       'Accept': 'application/json',
      //     },
      //   }
      // );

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




import React, { useRef, useState } from 'react';
import SignatureCanvas from 'react-signature-canvas';

const DisabilityForm = () => {

 const [formData, setFormData] = useState({
    // Page 1
    fullName: { first: '', middle: '', last: '' },
    ssn: '',
    englishPreferred: '',
    preferredLanguageSpeak: '',
    preferredLanguageWrite: '',
    dob: { month: '', day: '', year: '' },
    birthPlace: '',
    usCitizen: '',
    alienLawfullyPresent: '',
    lawfulAdmissionDate: { month: '', day: '', year: '' },
    birthName: '',
    usedOtherNames: '',
    otherNames: '',
    usedOtherSSN: '',
    otherSSNs: '',
    conditionSevereDate: '',
    railroadWork: '',
    foreignCredits: '',
    foreignCountries: '',
    pensionEntitled: '',
    pensionEntitledDate: { month: '', year: '' },
    pensionEligibleDate: { month: '', year: '' },

    // Page 2
    everMarried: '',
    currentSpouse: {
      name: '',
      marriageDate: { month: '', day: '', year: '' },
      marriagePlace: '',
      performedBy: '',
      spouseDob: '',
      spouseSSN: ''
    },
    otherMarriages: [],
    childMarriages: [],

    // Page 3
    children: [],
    allYearsCovered: '',
    uncoveredYears: '',
    employers: [],
    selfEmployed: '',
    selfEmploymentYears: [],
    selfEmploymentType: '',
    selfEmploymentEarnings: '',
    lastYearEarnings: '',
    thisYearEarnings: '',
    stillUnableToWork: '',
    ableToWorkDate: { month: '', day: '', year: '' },
    conditionWorkRelated: '',
    blindLowVision: '',

    // Page 4
    otherBenefitsFiled: '',
    otherBenefitsTypes: [],
    employerPayments: '',
    employerPaymentsAmount: '',
    employerPaymentsExplanation: '',
    expectedPayments: '',
    expectedPaymentsAmount: '',
    expectedPaymentsExplanation: '',
    childUnder3: '',
    dependentParent: '',
    dependentParentInfo: '',
    parentBenefits: '',
    parentBenefitsInfo: '',

    // Page 5
    remarks: '',
    signature: '',
    signatureDate: { month: '', day: '', year: '' },
    phoneNumber: { area: '', number: '' },
    directDeposit: {
      routingNumber: '',
      accountNumber: '',
      accountType: '',
      enrollmentOption: ''
    },
    mailingAddress: {
      street: '',
      apt: '',
      cityState: '',
      zip: '',
      county: ''
    },
    witness1: {
      signature: '',
      address: ''
    },
    witness2: {
      signature: '',
      address: ''
    }
  });

  // Refs for signature canvases
  const applicantSigPad = useRef(null);
  const witness1SigPad = useRef(null);
  const witness2SigPad = useRef(null);

  // Handlers
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      setFormData(prev => ({
        ...prev,
        [name]: checked ? 'Yes' : 'No'
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleNestedChange = (parent, field, value) => {
    setFormData(prev => ({
      ...prev,
      [parent]: {
        ...prev[parent],
        [field]: value
      }
    }));
  };

  const addEmployer = () => {
    setFormData(prev => ({
      ...prev,
      employers: [
        ...prev.employers,
        {
          nameAddress: '',
          workBeganMonth: '',
          workBeganYear: '',
          workEndedMonth: '',
          workEndedYear: ''
        }
      ]
    }));
  };

  const removeEmployer = (index) => {
    setFormData(prev => ({
      ...prev,
      employers: prev.employers.filter((_, i) => i !== index)
    }));
  };

  const handleEmployerChange = (index, field, value) => {
    setFormData(prev => ({
      ...prev,
      employers: prev.employers.map((employer, i) =>
        i === index ? { ...employer, [field]: value } : employer
      )
    }));
  };

  const handleSelfEmploymentYearChange = (e) => {
    const { value, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      selfEmploymentYears: checked
        ? [...prev.selfEmploymentYears, value]
        : prev.selfEmploymentYears.filter(year => year !== value)
    }));
  };

  const handleBenefitsTypeChange = (e) => {
    const { value, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      otherBenefitsTypes: checked
        ? [...prev.otherBenefitsTypes, value]
        : prev.otherBenefitsTypes.filter(type => type !== value)
    }));
  };

  // Signature handlers
  const clearApplicantSignature = () => {
    applicantSigPad.current.clear();
    setFormData(prev => ({ ...prev, signature: '' }));
  };

  const saveApplicantSignature = () => {
    const signature = applicantSigPad.current.getTrimmedCanvas().toDataURL('image/png');
    setFormData(prev => ({ ...prev, signature: signature }));
  };

  const clearWitness1Signature = () => {
    witness1SigPad.current.clear();
    setFormData(prev => ({ ...prev, witness1: { ...prev.witness1, signature: '' } }));
  };

  const saveWitness1Signature = () => {
    const signature = witness1SigPad.current.getTrimmedCanvas().toDataURL('image/png');
    setFormData(prev => ({ ...prev, witness1: { ...prev.witness1, signature: signature } }));
  };

  const clearWitness2Signature = () => {
    witness2SigPad.current.clear();
    setFormData(prev => ({ ...prev, witness2: { ...prev.witness2, signature: '' } }));
  };

  const saveWitness2Signature = () => {
    const signature = witness2SigPad.current.getTrimmedCanvas().toDataURL('image/png');
    setFormData(prev => ({ ...prev, witness2: { ...prev.witness2, signature: signature } }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const formDataToSend = new FormData();
    
   
    // Map all form data to match the API structure
formDataToSend.append('answers[153][first]', formData.fullName.first);
formDataToSend.append('answers[153][middle]', formData.fullName.middle);
formDataToSend.append('answers[153][last]', formData.fullName.last);
formDataToSend.append('answers[154]', formData.ssn);
formDataToSend.append('answers[155]', formData.englishPreferred);
formDataToSend.append('answers[156]', formData.preferredLanguageSpeak);
formDataToSend.append('answers[157]', formData.preferredLanguageWrite);
formDataToSend.append('answers[158][month]', formData.dob.month);
formDataToSend.append('answers[158][day]', formData.dob.day);
formDataToSend.append('answers[158][year]', formData.dob.year);
formDataToSend.append('answers[159]', formData.birthPlace);
formDataToSend.append('answers[280]', formData.usCitizen);
formDataToSend.append('answers[160]', formData.alienLawfullyPresent);
formDataToSend.append('answers[161][month]', formData.lawfulAdmissionDate.month);
formDataToSend.append('answers[161][year]', formData.lawfulAdmissionDate.year);
formDataToSend.append('answers[162]', formData.birthName);
formDataToSend.append('answers[163]', formData.usedOtherNames);
formDataToSend.append('answers[164]', formData.otherNames);
formDataToSend.append('answers[165]', formData.usedOtherSSN);
formDataToSend.append('answers[166]', formData.otherSSNs);
formDataToSend.append('answers[167]', formData.conditionSevereDate);
formDataToSend.append('answers[168]', formData.railroadWork);
formDataToSend.append('answers[169]', formData.foreignCredits);
formDataToSend.append('answers[170]', formData.foreignCountries);
formDataToSend.append('answers[171]', formData.pensionEntitled);
formDataToSend.append('answers[172][shorttext-9]', formData.pensionEntitledDate.month);
formDataToSend.append('answers[172][shorttext-10]', formData.pensionEntitledDate.year);
formDataToSend.append('answers[172][shorttext-11]', formData.pensionEligibleDate.month);
formDataToSend.append('answers[172][shorttext-12]', formData.pensionEligibleDate.year);

// Marriage information
formDataToSend.append('answers[175]', formData.everMarried);
formDataToSend.append('answers[176]', formData.currentSpouse ? 'Yes' : 'None');
formDataToSend.append('answers[177]', formData.currentSpouse?.name || '');
formDataToSend.append('answers[178][month]', formData.currentSpouse?.marriageDate.month || '');
formDataToSend.append('answers[178][day]', formData.currentSpouse?.marriageDate.day || '');
formDataToSend.append('answers[178][year]', formData.currentSpouse?.marriageDate.year || '');
formDataToSend.append('answers[179]', formData.currentSpouse?.marriagePlace || '');
formDataToSend.append('answers[180][]', formData.currentSpouse?.performedBy || '');
formDataToSend.append('answers[181]', formData.currentSpouse?.spouseDob || '');
formDataToSend.append('answers[182]', formData.currentSpouse?.spouseSSN || '');

// Other marriages
formDataToSend.append('answers[185]', formData.otherMarriages.length > 0 ? '' : 'None');
formDataToSend.append('answers[196]', formData.otherMarriages[0]?.name || '');
formDataToSend.append('answers[197][month]', formData.otherMarriages[0]?.marriageDate.month || '');
formDataToSend.append('answers[197][day]', formData.otherMarriages[0]?.marriageDate.day || '');
formDataToSend.append('answers[197][year]', formData.otherMarriages[0]?.marriageDate.year || '');
formDataToSend.append('answers[198]', formData.otherMarriages[0]?.marriagePlace || '');
formDataToSend.append('answers[199][month]', formData.otherMarriages[0]?.divorceDate.month || '');
formDataToSend.append('answers[199][day]', formData.otherMarriages[0]?.divorceDate.day || '');
formDataToSend.append('answers[199][year]', formData.otherMarriages[0]?.divorceDate.year || '');
formDataToSend.append('answers[200]', formData.otherMarriages[0]?.divorcePlace || '');
formDataToSend.append('answers[201][]', formData.otherMarriages[0]?.performedBy || '');
formDataToSend.append('answers[202]', formData.otherMarriages[0]?.spouseDob || '');
formDataToSend.append('answers[203][month]', formData.otherMarriages[0]?.deathDate.month || '');
formDataToSend.append('answers[203][day]', formData.otherMarriages[0]?.deathDate.day || '');
formDataToSend.append('answers[203][year]', formData.otherMarriages[0]?.deathDate.year || '');
formDataToSend.append('answers[204]', formData.otherMarriages[0]?.spouseSSN || '');

// Children
formDataToSend.append('answers[207]', formData.children);

// Employment history
formDataToSend.append('answers[210]', formData.allYearsCovered);
formDataToSend.append('answers[211]', formData.uncoveredYears);
formDataToSend.append('answers[212]', formData.employers.length > 0 ? 'Yes' : 'No');

// Employers
formData.employers.forEach((employer, index) => {
  const prefix = `answers[${213 + (index * 3)}]`;
  formDataToSend.append(`${prefix}`, employer.nameAddress);
  formDataToSend.append(`answers[${214 + (index * 3)}][shorttext-1]`, employer.workBeganMonth);
  formDataToSend.append(`answers[${214 + (index * 3)}][shorttext-2]`, employer.workBeganYear);
  formDataToSend.append(`answers[${214 + (index * 3)}][shorttext-5]`, employer.workEndedMonth);
  formDataToSend.append(`answers[${214 + (index * 3)}][shorttext-4]`, employer.workEndedYear);
});

// Self-employment
formDataToSend.append('answers[221]', formData.selfEmployed);
formDataToSend.append('answers[222][option1-3]', formData.selfEmploymentYears.includes('This year') ? 'This year' : '');
formDataToSend.append('answers[222][option2-3]', formData.selfEmploymentYears.includes('Last year') ? 'Last year' : '');
formDataToSend.append('answers[222][shorttext-1]', formData.selfEmploymentType);
formDataToSend.append('answers[222][shorttext-4]', formData.selfEmploymentType);
formDataToSend.append('answers[223]', formData.selfEmploymentEarnings);
formDataToSend.append('answers[224][shorttext-2]', formData.lastYearEarnings);
formDataToSend.append('answers[225][shorttext-2]', formData.thisYearEarnings);

// Disability information
formDataToSend.append('answers[226]', formData.stillUnableToWork);
formDataToSend.append('answers[227][month]', formData.ableToWorkDate.month);
formDataToSend.append('answers[227][day]', formData.ableToWorkDate.day);
formDataToSend.append('answers[227][year]', formData.ableToWorkDate.year);
formDataToSend.append('answers[228]', formData.conditionWorkRelated);
formDataToSend.append('answers[229]', formData.blindLowVision);

// Other benefits
formDataToSend.append('answers[232]', formData.otherBenefitsFiled);
formDataToSend.append('answers[233][]', formData.otherBenefitsTypes.includes('Veterans Administration Benefits') ? 'Veterans Administration Benefits' : '');
formDataToSend.append('answers[233][]', formData.otherBenefitsTypes.includes('Welfare') ? 'Welfare' : '');
formDataToSend.append('answers[233][]', formData.otherBenefitsTypes.includes('Supplemental Security Income') ? 'Supplemental Security Income' : '');
formDataToSend.append('answers[233][]', formData.otherBenefitsTypes.includes('Other') ? 'Other (If "Other," complete a Workers\' Compensation/Public Disability Benefit Questionnaire)' : '');

// Employer payments
formDataToSend.append('answers[234]', formData.employerPayments);
formDataToSend.append('answers[235]', formData.employerPaymentsAmount);
formDataToSend.append('answers[294]', formData.employerPaymentsExplanation);
formDataToSend.append('answers[237]', formData.expectedPayments);
formDataToSend.append('answers[238]', formData.expectedPaymentsAmount);
formDataToSend.append('answers[295]', formData.expectedPaymentsExplanation);

// Family information
formDataToSend.append('answers[240]', formData.childUnder3);
formDataToSend.append('answers[241]', formData.dependentParent);
formDataToSend.append('answers[242]', formData.dependentParentInfo);
formDataToSend.append('answers[243]', formData.parentBenefits);
formDataToSend.append('answers[244]', formData.parentBenefitsInfo);

// Remarks and signature
formDataToSend.append('answers[247]', formData.remarks);
// formDataToSend.append('answers[296]', formData.signature); 
formDataToSend.append('answers[251][month]', formData.signatureDate.month);
formDataToSend.append('answers[251][day]', formData.signatureDate.day);
formDataToSend.append('answers[251][year]', formData.signatureDate.year);
formDataToSend.append('answers[252][area]', formData.phoneNumber.area);
formDataToSend.append('answers[252][phone]', formData.phoneNumber.number);

// Direct deposit
formDataToSend.append('answers[254]', formData.directDeposit.routingNumber);
formDataToSend.append('answers[255]', formData.directDeposit.accountNumber);
formDataToSend.append('answers[256][]', formData.directDeposit.accountType === 'Checking' ? 'Checking' : '');
formDataToSend.append('answers[256][]', formData.directDeposit.accountType === 'Savings' ? 'Savings' : '');
formDataToSend.append('answers[257][]', formData.directDeposit.enrollmentOption === 'Enroll in Direct Express' ? 'Enroll in Direct Express' : '');
formDataToSend.append('answers[257][]', formData.directDeposit.enrollmentOption === 'Direct Deposit Refused' ? 'Direct Deposit Refused' : '');

// Address
formDataToSend.append('answers[258][addr_line1]', formData.mailingAddress.street);
formDataToSend.append('answers[258][addr_line2]', formData.mailingAddress.apt);
formDataToSend.append('answers[258][city]', formData.mailingAddress.cityState);
formDataToSend.append('answers[258][postal]', formData.mailingAddress.zip);
formDataToSend.append('answers[258][state]', formData.mailingAddress.county);

// Witnesses
// formDataToSend.append('answers[260]', formData.witness1.signature); // File upload in reality
formDataToSend.append('answers[261]', formData.witness1.address);
// formDataToSend.append('answers[262]', formData.witness2.signature); // File upload in reality
formDataToSend.append('answers[263]', formData.witness2.address);
   
    

    if (formData.signature) {
      const applicantSigBlob = await fetch(formData.signature).then(res => res.blob());
      formDataToSend.append('answers[297]', applicantSigBlob, 'applicant_signature.png');
    }

    if (formData.witness1.signature) {
      const witness1SigBlob = await fetch(formData.witness1.signature).then(res => res.blob());
      formDataToSend.append('answers[260]', witness1SigBlob, 'witness1_signature.png');
    }

    if (formData.witness2.signature) {
      const witness2SigBlob = await fetch(formData.witness2.signature).then(res => res.blob());
      formDataToSend.append('answers[262]', witness2SigBlob, 'witness2_signature.png');
    }
    
    // Add all other fields similarly...
    
    try {
      const response = await fetch(
        'https://api.jotform.com/form/252101421160436/submissions?apiKey=07c05b71d9b676d89fe92feaa1b77979',
        {
          method: 'POST',
          body: formDataToSend,
          headers: {
            'Accept': 'application/json',
          },
        }
      );
      
      const data = await response.json();
      console.log('Submission successful:', data);
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 ">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Page 1 */}
        <div className="border-b pb-6 mb-6">
          <h1 className="text-xl font-bold text-center mb-4">APPLICATION FOR DISABILITY INSURANCE BENEFITS</h1>
          <p className="mb-6">I apply for a period of disability and/or all insurance benefits for which I am eligible under Title II and Part A of Title XVIII of the Social Security Act, as presently amended.</p>
          
          {/* Full Name */}
          <div className="mb-4">
            <label className="block font-medium mb-1">1. PRINT your name</label>
            <div className="grid grid-cols-3 gap-4">
              <input
                type="text"
                name="fullName.first"
                value={formData.fullName.first}
                onChange={(e) => handleNestedChange('fullName', 'first', e.target.value)}
                placeholder="First Name"
                className="border p-2 w-full"
              />
              <input
                type="text"
                name="fullName.middle"
                value={formData.fullName.middle}
                onChange={(e) => handleNestedChange('fullName', 'middle', e.target.value)}
                placeholder="Middle Initial"
                className="border p-2 w-full"
              />
              <input
                type="text"
                name="fullName.last"
                value={formData.fullName.last}
                onChange={(e) => handleNestedChange('fullName', 'last', e.target.value)}
                placeholder="Last Name"
                className="border p-2 w-full"
              />
            </div>
          </div>
          
          {/* SSN */}
          <div className="mb-4">
            <label className="block font-medium mb-1">2. Enter your Social Security Number</label>
            <input
              type="text"
              name="ssn"
              value={formData.ssn}
              onChange={handleChange}
              placeholder="XXX-XX-XXXX"
              className="border p-2 w-full"
            />
          </div>
          
          {/* Preferred Language */}
          <div className="mb-4">
            <label className="block font-medium mb-1">3. Is English your preferred language?</label>
            <div className="flex space-x-4">
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="englishPreferred"
                  value="Yes"
                  checked={formData.englishPreferred === 'Yes'}
                  onChange={handleChange}
                  className="mr-2"
                />
                Yes
              </label>
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="englishPreferred"
                  value="No"
                  checked={formData.englishPreferred === 'No'}
                  onChange={handleChange}
                  className="mr-2"
                />
                No
              </label>
            </div>
            
            {formData.englishPreferred === 'No' && (
              <div className="mt-2 grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium mb-1">Language you prefer to speak:</label>
                  <input
                    type="text"
                    name="preferredLanguageSpeak"
                    value={formData.preferredLanguageSpeak}
                    onChange={handleChange}
                    className="border p-2 w-full"
                  />
                </div>
                <div>
                  <label className="block font-medium mb-1">Language you prefer to write:</label>
                  <input
                    type="text"
                    name="preferredLanguageWrite"
                    value={formData.preferredLanguageWrite}
                    onChange={handleChange}
                    className="border p-2 w-full"
                  />
                </div>
              </div>
            )}
          </div>
          
          {/* Date of Birth */}
          <div className="mb-4">
            <label className="block font-medium mb-1">4a. Enter your date of birth</label>
            <div className="grid grid-cols-3 gap-4">
              <input
                type="text"
                name="dob.month"
                value={formData.dob.month}
                onChange={(e) => handleNestedChange('dob', 'month', e.target.value)}
                placeholder="Month"
                className="border p-2 w-full"
              />
              <input
                type="text"
                name="dob.day"
                value={formData.dob.day}
                onChange={(e) => handleNestedChange('dob', 'day', e.target.value)}
                placeholder="Day"
                className="border p-2 w-full"
              />
              <input
                type="text"
                name="dob.year"
                value={formData.dob.year}
                onChange={(e) => handleNestedChange('dob', 'year', e.target.value)}
                placeholder="Year"
                className="border p-2 w-full"
              />
            </div>
          </div>
          
          {/* Birth Place */}
          <div className="mb-4">
            <label className="block font-medium mb-1">4b. Name of city and state or foreign country where you were born</label>
            <input
              type="text"
              name="birthPlace"
              value={formData.birthPlace}
              onChange={handleChange}
              className="border p-2 w-full"
            />
          </div>
          
          {/* Citizenship */}
          <div className="mb-4">
            <label className="block font-medium mb-1">5a. Are you a U.S. citizen?</label>
            <div className="flex space-x-4">
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="usCitizen"
                  value="Yes"
                  checked={formData.usCitizen === 'Yes'}
                  onChange={handleChange}
                  className="mr-2"
                />
                Yes
              </label>
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="usCitizen"
                  value="No"
                  checked={formData.usCitizen === 'No'}
                  onChange={handleChange}
                  className="mr-2"
                />
                No
              </label>
            </div>
            
            {formData.usCitizen === 'No' && (
              <div className="mt-2">
                <label className="block font-medium mb-1">5b. Are you an alien lawfully present in the U.S.?</label>
                <div className="flex space-x-4">
                  <label className="inline-flex items-center">
                    <input
                      type="radio"
                      name="alienLawfullyPresent"
                      value="Yes"
                      checked={formData.alienLawfullyPresent === 'Yes'}
                      onChange={handleChange}
                      className="mr-2"
                    />
                    Yes
                  </label>
                  <label className="inline-flex items-center">
                    <input
                      type="radio"
                      name="alienLawfullyPresent"
                      value="No"
                      checked={formData.alienLawfullyPresent === 'No'}
                      onChange={handleChange}
                      className="mr-2"
                    />
                    No
                  </label>
                </div>
                
                {formData.alienLawfullyPresent === 'Yes' && (
                  <div className="mt-2">
                    <label className="block font-medium mb-1">5c. When were you lawfully admitted to the U.S.?</label>
                    <div className="grid grid-cols-3 gap-4">
                      <input
                        type="text"
                        name="lawfulAdmissionDate.month"
                        value={formData.lawfulAdmissionDate.month}
                        onChange={(e) => handleNestedChange('lawfulAdmissionDate', 'month', e.target.value)}
                        placeholder="Month"
                        className="border p-2 w-full"
                      />
                      <input
                        type="text"
                        name="lawfulAdmissionDate.day"
                        value={formData.lawfulAdmissionDate.day}
                        onChange={(e) => handleNestedChange('lawfulAdmissionDate', 'day', e.target.value)}
                        placeholder="Day"
                        className="border p-2 w-full"
                      />
                      <input
                        type="text"
                        name="lawfulAdmissionDate.year"
                        value={formData.lawfulAdmissionDate.year}
                        onChange={(e) => handleNestedChange('lawfulAdmissionDate', 'year', e.target.value)}
                        placeholder="Year"
                        className="border p-2 w-full"
                      />
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
          
          {/* Name at Birth */}
          <div className="mb-4">
            <label className="block font-medium mb-1">6a. Enter your name at birth if different from above</label>
            <input
              type="text"
              name="birthName"
              value={formData.birthName}
              onChange={handleChange}
              className="border p-2 w-full"
            />
          </div>
          
          {/* Other Names */}
          <div className="mb-4">
            <label className="block font-medium mb-1">6b. Have you used any other names?</label>
            <div className="flex space-x-4">
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="usedOtherNames"
                  value="Yes"
                  checked={formData.usedOtherNames === 'Yes'}
                  onChange={handleChange}
                  className="mr-2"
                />
                Yes
              </label>
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="usedOtherNames"
                  value="No"
                  checked={formData.usedOtherNames === 'No'}
                  onChange={handleChange}
                  className="mr-2"
                />
                No
              </label>
            </div>
            
            {formData.usedOtherNames === 'Yes' && (
              <div className="mt-2">
                <label className="block font-medium mb-1">6c. Other name(s) used</label>
                <input
                  type="text"
                  name="otherNames"
                  value={formData.otherNames}
                  onChange={handleChange}
                  className="border p-2 w-full"
                />
              </div>
            )}
          </div>
          
          {/* Other SSNs */}
          <div className="mb-4">
            <label className="block font-medium mb-1">7a. Have you used any other Social Security number(s)?</label>
            <div className="flex space-x-4">
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="usedOtherSSN"
                  value="Yes"
                  checked={formData.usedOtherSSN === 'Yes'}
                  onChange={handleChange}
                  className="mr-2"
                />
                Yes
              </label>
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="usedOtherSSN"
                  value="No"
                  checked={formData.usedOtherSSN === 'No'}
                  onChange={handleChange}
                  className="mr-2"
                />
                No
              </label>
            </div>
            
            {formData.usedOtherSSN === 'Yes' && (
              <div className="mt-2">
                <label className="block font-medium mb-1">7b. Enter Social Security number(s) used</label>
                <input
                  type="text"
                  name="otherSSNs"
                  value={formData.otherSSNs}
                  onChange={handleChange}
                  className="border p-2 w-full"
                />
              </div>
            )}
          </div>
          
          {/* Condition Severity Date */}
          <div className="mb-4">
            <label className="block font-medium mb-1">8. When do you believe your condition(s) became severe enough to keep you from working (even if you have never worked)?</label>
            <textarea
              name="conditionSevereDate"
              value={formData.conditionSevereDate}
              onChange={handleChange}
              className="border p-2 w-full"
              rows={3}
            />
          </div>
          
          {/* Railroad Work */}
          <div className="mb-4">
            <label className="block font-medium mb-1">9. Did you or your spouse (or prior spouse) work in the railroad industry for 5 years or more?</label>
            <div className="flex space-x-4">
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="railroadWork"
                  value="Yes"
                  checked={formData.railroadWork === 'Yes'}
                  onChange={handleChange}
                  className="mr-2"
                />
                Yes
              </label>
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="railroadWork"
                  value="No"
                  checked={formData.railroadWork === 'No'}
                  onChange={handleChange}
                  className="mr-2"
                />
                No
              </label>
            </div>
          </div>
          
          {/* Foreign Credits */}
          <div className="mb-4">
            <label className="block font-medium mb-1">10a. Do you have Social Security credits (for example, based on work or residence) under another country's Social Security System?</label>
            <div className="flex space-x-4">
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="foreignCredits"
                  value="Yes"
                  checked={formData.foreignCredits === 'Yes'}
                  onChange={handleChange}
                  className="mr-2"
                />
                Yes
              </label>
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="foreignCredits"
                  value="No"
                  checked={formData.foreignCredits === 'No'}
                  onChange={handleChange}
                  className="mr-2"
                />
                No
              </label>
            </div>
            
            {formData.foreignCredits === 'Yes' && (
              <div className="mt-2">
                <label className="block font-medium mb-1">10b. List the country(ies)</label>
                <textarea
                  name="foreignCountries"
                  value={formData.foreignCountries}
                  onChange={handleChange}
                  className="border p-2 w-full"
                  rows={3}
                />
              </div>
            )}
          </div>
          
          {/* Pension */}
          <div className="mb-4">
            <label className="block font-medium mb-1">11a. Are you entitled to, or do you expect to be entitled to, a pension or annuity (or a lump sum in place of a pension or annuity) based on your work after 1956 not covered by Social Security?</label>
            <div className="flex space-x-4">
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="pensionEntitled"
                  value="Yes"
                  checked={formData.pensionEntitled === 'Yes'}
                  onChange={handleChange}
                  className="mr-2"
                />
                Yes
              </label>
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="pensionEntitled"
                  value="No"
                  checked={formData.pensionEntitled === 'No'}
                  onChange={handleChange}
                  className="mr-2"
                />
                No
              </label>
            </div>
            
            {formData.pensionEntitled === 'Yes' && (
              <div className="mt-2 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-medium mb-1">I became entitled, or expect to become entitled, beginning</label>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        name="pensionEntitledDate.month"
                        value={formData.pensionEntitledDate.month}
                        onChange={(e) => handleNestedChange('pensionEntitledDate', 'month', e.target.value)}
                        placeholder="Month"
                        className="border p-2 w-full"
                      />
                      <input
                        type="text"
                        name="pensionEntitledDate.year"
                        value={formData.pensionEntitledDate.year}
                        onChange={(e) => handleNestedChange('pensionEntitledDate', 'year', e.target.value)}
                        placeholder="Year"
                        className="border p-2 w-full"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-medium mb-1">I became eligible, or expect to become eligible, beginning</label>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        name="pensionEligibleDate.month"
                        value={formData.pensionEligibleDate.month}
                        onChange={(e) => handleNestedChange('pensionEligibleDate', 'month', e.target.value)}
                        placeholder="Month"
                        className="border p-2 w-full"
                      />
                      <input
                        type="text"
                        name="pensionEligibleDate.year"
                        value={formData.pensionEligibleDate.year}
                        onChange={(e) => handleNestedChange('pensionEligibleDate', 'year', e.target.value)}
                        placeholder="Year"
                        className="border p-2 w-full"
                      />
                    </div>
                  </div>
                </div>
                <p className="italic">
                  I AGREE TO PROMPTLY NOTIFY the Social Security Administration if I become entitled to a pension or annuity based on my employment not covered by Social Security, or if such pension or annuity stops.
                </p>
              </div>
            )}
          </div>
        </div>
        
        {/* Page 2 - Marriage Information */}
        <div className="border-b pb-6 mb-6">
          <h2 className="text-lg font-bold mb-4">Marriage Information</h2>
          
          {/* Ever Married */}
          <div className="mb-4">
            <label className="block font-medium mb-1">12a. Have you ever been married?</label>
            <div className="flex space-x-4">
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="everMarried"
                  value="Yes"
                  checked={formData.everMarried === 'Yes'}
                  onChange={handleChange}
                  className="mr-2"
                />
                Yes
              </label>
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="everMarried"
                  value="No"
                  checked={formData.everMarried === 'No'}
                  onChange={handleChange}
                  className="mr-2"
                />
                No
              </label>
            </div>
            
            {formData.everMarried === 'Yes' && (
              <div className="mt-4 space-y-4">
                {/* Current Marriage */}
                <div className="border p-4 rounded">
                  <h3 className="font-medium mb-2">12b. Give the following information about your current marriage. If not currently married, write "None"</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-medium mb-1">Spouse's name (including maiden name)</label>
                      <input
                        type="text"
                        name="currentSpouse.name"
                        value={formData.currentSpouse.name}
                        onChange={(e) => handleNestedChange('currentSpouse', 'name', e.target.value)}
                        className="border p-2 w-full"
                      />
                    </div>
                    
                    <div>
                      <label className="block font-medium mb-1">When (Month, day, year)</label>
                      <div className="grid grid-cols-3 gap-2">
                        <input
                          type="text"
                          name="currentSpouse.marriageDate.month"
                          value={formData.currentSpouse.marriageDate.month}
                          onChange={(e) => handleNestedChange('currentSpouse.marriageDate', 'month', e.target.value)}
                          placeholder="Month"
                          className="border p-2 w-full"
                        />
                        <input
                          type="text"
                          name="currentSpouse.marriageDate.day"
                          value={formData.currentSpouse.marriageDate.day}
                          onChange={(e) => handleNestedChange('currentSpouse.marriageDate', 'day', e.target.value)}
                          placeholder="Day"
                          className="border p-2 w-full"
                        />
                        <input
                          type="text"
                          name="currentSpouse.marriageDate.year"
                          value={formData.currentSpouse.marriageDate.year}
                          onChange={(e) => handleNestedChange('currentSpouse.marriageDate', 'year', e.target.value)}
                          placeholder="Year"
                          className="border p-2 w-full"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block font-medium mb-1">Where (Name of City and State)</label>
                      <input
                        type="text"
                        name="currentSpouse.marriagePlace"
                        value={formData.currentSpouse.marriagePlace}
                        onChange={(e) => handleNestedChange('currentSpouse', 'marriagePlace', e.target.value)}
                        className="border p-2 w-full"
                      />
                    </div>
                    
                    <div>
                      <label className="block font-medium mb-1">Marriage performed by</label>
                      <div className="space-y-2">
                        <label className="inline-flex items-center">
                          <input
                            type="checkbox"
                            name="currentSpouse.performedBy"
                            value="Clergyman or public official"
                            checked={formData.currentSpouse.performedBy === 'Clergyman or public official'}
                            onChange={(e) => handleNestedChange('currentSpouse', 'performedBy', e.target.checked ? 'Clergyman or public official' : '')}
                            className="mr-2"
                          />
                          Clergyman or public official
                        </label>
                        <label className="inline-flex items-center">
                          <input
                            type="checkbox"
                            name="currentSpouse.performedBy"
                            value="Other"
                            checked={formData.currentSpouse.performedBy === 'Other'}
                            onChange={(e) => handleNestedChange('currentSpouse', 'performedBy', e.target.checked ? 'Other' : '')}
                            className="mr-2"
                          />
                          Other (Explain in Remarks)
                        </label>
                      </div>
                    </div>
                    
                    <div>
                      <label className="block font-medium mb-1">Spouse's date of birth (or age)</label>
                      <input
                        type="text"
                        name="currentSpouse.spouseDob"
                        value={formData.currentSpouse.spouseDob}
                        onChange={(e) => handleNestedChange('currentSpouse', 'spouseDob', e.target.value)}
                        className="border p-2 w-full"
                      />
                    </div>
                    
                    <div>
                      <label className="block font-medium mb-1">Spouse's Social Security Number (If none or unknown, so indicate)</label>
                      <input
                        type="text"
                        name="currentSpouse.spouseSSN"
                        value={formData.currentSpouse.spouseSSN}
                        onChange={(e) => handleNestedChange('currentSpouse', 'spouseSSN', e.target.value)}
                        className="border p-2 w-full"
                      />
                    </div>
                  </div>
                </div>
                
                {/* Other Marriages */}
                <div className="border p-4 rounded">
                  <h3 className="font-medium mb-2">12c. Enter information about any other marriage if you:</h3>
                  <ul className="list-disc pl-5 mb-4">
                    <li>Had a marriage that lasted at least 10 years; or</li>
                    <li>Had a marriage that ended due to the death of your spouse, regardless of duration; or</li>
                    <li>Were divorced, remarried the same individual within the year immediately following the year of the divorce, and the combined period of marriage totaled 10 years or more.</li>
                  </ul>
                  
                  <p className="mb-2">If none, write "None."</p>
                  <input
                    type="text"
                    name="otherMarriages"
                    value={formData.otherMarriages}
                    onChange={handleChange}
                    className="border p-2 w-full"
                  />
                </div>
                
                {/* Child Marriages */}
                <div className="border p-4 rounded">
                  <h3 className="font-medium mb-2">12d. Enter information about any marriage if you:</h3>
                  <ul className="list-disc pl-5 mb-4">
                    <li>Have a child(ren) who is under age 16 or disabled or handicapped (age 16 or over and disability began before age 22); and</li>
                    <li>Were married for less than 10 years to the child's mother or father, who is now deceased; and</li>
                    <li>The marriage ended in divorce</li>
                  </ul>
                  
                  <p className="mb-2">If none, write "None."</p>
                  <input
                    type="text"
                    name="childMarriages"
                    value={formData.childMarriages}
                    onChange={handleChange}
                    className="border p-2 w-full"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Page 3 - Children and Employment */}
        <div className="border-b pb-6 mb-6">
          <h2 className="text-lg font-bold mb-4">Children and Employment Information</h2>
          
          {/* Children */}
          <div className="mb-4">
            <h3 className="font-medium mb-2">13. If your claim for disability benefits is approved, your children (including adopted children, and stepchildren) or dependent grandchildren (including stepgrandchildren) may be eligible for benefits based on your earnings record.</h3>
            <p className="mb-2">List below: FULL NAME OF ALL such children who are now or were in the past 12 months UNMARRIED and:</p>
            <ul className="list-disc pl-5 mb-4">
              <li>UNDER AGE 18</li>
              <li>AGE 18 TO 19 AND ATTENDING ELEMENTARY OR SECONDARY SCHOOL FULL-TIME</li>
              <li>DISABLED OR HANDICAPPED (age 18 or over and disability began before age 22)</li>
            </ul>
            
            <textarea
              name="children"
              value={formData.children}
              onChange={handleChange}
              className="border p-2 w-full"
              rows={4}
            />
          </div>
          
          {/* Employment History */}
          <div className="mb-4">
            <label className="block font-medium mb-1">14a. Did you have wages or self-employment income covered under Social Security in all years from 1978 through last year?</label>
            <div className="flex space-x-4">
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="allYearsCovered"
                  value="Yes"
                  checked={formData.allYearsCovered === 'Yes'}
                  onChange={handleChange}
                  className="mr-2"
                />
                Yes
              </label>
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="allYearsCovered"
                  value="No"
                  checked={formData.allYearsCovered === 'No'}
                  onChange={handleChange}
                  className="mr-2"
                />
                No
              </label>
            </div>
            
            {formData.allYearsCovered === 'No' && (
              <div className="mt-2">
                <label className="block font-medium mb-1">14b. List the years from 1978 through last year in which you did not have wages or self-employment income covered under Social Security</label>
                <textarea
                  name="uncoveredYears"
                  value={formData.uncoveredYears}
                  onChange={handleChange}
                  className="border p-2 w-full"
                  rows={3}
                />
              </div>
            )}
          </div>
          
          {/* Recent Employers */}
          <div className="mb-4">
            <label className="block font-medium mb-1">15. Enter below the names and addresses of all the persons, companies, or Government agencies for whom you have worked this year and last year. IF NONE, WRITE "NONE" BELOW AND GO TO ITEM 16.</label>
            
            {formData.employers.map((employer, index) => (
              <div key={index} className="border p-4 rounded mb-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block font-medium mb-1">NAME AND ADDRESS OF EMPLOYER</label>
                    <textarea
                      name={`employers[${index}].nameAddress`}
                      value={employer.nameAddress}
                      onChange={(e) => handleEmployerChange(index, 'nameAddress', e.target.value)}
                      className="border p-2 w-full"
                      rows={2}
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-medium mb-1">Work Began</label>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          name={`employers[${index}].workBeganMonth`}
                          value={employer.workBeganMonth}
                          onChange={(e) => handleEmployerChange(index, 'workBeganMonth', e.target.value)}
                          placeholder="Month"
                          className="border p-2 w-full"
                        />
                        <input
                          type="text"
                          name={`employers[${index}].workBeganYear`}
                          value={employer.workBeganYear}
                          onChange={(e) => handleEmployerChange(index, 'workBeganYear', e.target.value)}
                          placeholder="Year"
                          className="border p-2 w-full"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block font-medium mb-1">Work Ended (If still working show "Not Ended")</label>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          name={`employers[${index}].workEndedMonth`}
                          value={employer.workEndedMonth}
                          onChange={(e) => handleEmployerChange(index, 'workEndedMonth', e.target.value)}
                          placeholder="Month"
                          className="border p-2 w-full"
                        />
                        <input
                          type="text"
                          name={`employers[${index}].workEndedYear`}
                          value={employer.workEndedYear}
                          onChange={(e) => handleEmployerChange(index, 'workEndedYear', e.target.value)}
                          placeholder="Year"
                          className="border p-2 w-full"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                
                <button
                  type="button"
                  onClick={() => removeEmployer(index)}
                  className="bg-red-500 text-white px-3 py-1 rounded text-sm"
                >
                  Remove Employer
                </button>
              </div>
            ))}
            
            <button
              type="button"
              onClick={addEmployer}
              className="bg-blue-500 text-white px-3 py-1 rounded text-sm"
            >
              Add Employer
            </button>
          </div>
          
          {/* Self-Employment */}
          <div className="mb-4">
            <label className="block font-medium mb-1">16a. Were you self-employed this year or last year?</label>
            <div className="flex space-x-4">
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="selfEmployed"
                  value="Yes"
                  checked={formData.selfEmployed === 'Yes'}
                  onChange={handleChange}
                  className="mr-2"
                />
                Yes
              </label>
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="selfEmployed"
                  value="No"
                  checked={formData.selfEmployed === 'No'}
                  onChange={handleChange}
                  className="mr-2"
                />
                No
              </label>
            </div>
            
            {formData.selfEmployed === 'Yes' && (
              <div className="mt-2 space-y-4">
                <div className="flex space-x-4">
                  <label className="inline-flex items-center">
                    <input
                      type="checkbox"
                      name="selfEmploymentYears"
                      value="This year"
                      checked={formData.selfEmploymentYears.includes('This year')}
                      onChange={handleSelfEmploymentYearChange}
                      className="mr-2"
                    />
                    This year
                  </label>
                  <label className="inline-flex items-center">
                    <input
                      type="checkbox"
                      name="selfEmploymentYears"
                      value="Last year"
                      checked={formData.selfEmploymentYears.includes('Last year')}
                      onChange={handleSelfEmploymentYearChange}
                      className="mr-2"
                    />
                    Last year
                  </label>
                </div>
                
                <div>
                  <label className="block font-medium mb-1">In what type of trade/business were you self-employed? (For example, storekeeper, farmer, physician)</label>
                  <input
                    type="text"
                    name="selfEmploymentType"
                    value={formData.selfEmploymentType}
                    onChange={handleChange}
                    className="border p-2 w-full"
                  />
                </div>
                
                <div>
                  <label className="block font-medium mb-1">Were your net earnings from the trade or business $400 or more?</label>
                  <div className="flex space-x-4">
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="selfEmploymentEarnings"
                        value="Yes"
                        checked={formData.selfEmploymentEarnings === 'Yes'}
                        onChange={handleChange}
                        className="mr-2"
                      />
                      Yes
                    </label>
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        name="selfEmploymentEarnings"
                        value="No"
                        checked={formData.selfEmploymentEarnings === 'No'}
                        onChange={handleChange}
                        className="mr-2"
                      />
                      No
                    </label>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          {/* Earnings */}
          <div className="mb-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-medium mb-1">17a. How much were your total earnings last year? Count both wage and self-employment income. If none, write "None."</label>
                <input
                  type="text"
                  name="lastYearEarnings"
                  value={formData.lastYearEarnings}
                  onChange={handleChange}
                  className="border p-2 w-full"
                />
              </div>
              
              <div>
                <label className="block font-medium mb-1">17b. How much have you earned so far this year? If none, write "None."</label>
                <input
                  type="text"
                  name="thisYearEarnings"
                  value={formData.thisYearEarnings}
                  onChange={handleChange}
                  className="border p-2 w-full"
                />
              </div>
            </div>
          </div>
          
          {/* Work Ability */}
          <div className="mb-4">
            <label className="block font-medium mb-1">18a. Are you still unable to work because of your illnesses, injuries, or conditions?</label>
            <div className="flex space-x-4">
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="stillUnableToWork"
                  value="Yes"
                  checked={formData.stillUnableToWork === 'Yes'}
                  onChange={handleChange}
                  className="mr-2"
                />
                Yes
              </label>
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="stillUnableToWork"
                  value="No"
                  checked={formData.stillUnableToWork === 'No'}
                  onChange={handleChange}
                  className="mr-2"
                />
                No
              </label>
            </div>
            
            {formData.stillUnableToWork === 'No' && (
              <div className="mt-2">
                <label className="block font-medium mb-1">18b. Enter the date you became able to work</label>
                <div className="grid grid-cols-3 gap-4">
                  <input
                    type="text"
                    name="ableToWorkDate.month"
                    value={formData.ableToWorkDate.month}
                    onChange={(e) => handleNestedChange('ableToWorkDate', 'month', e.target.value)}
                    placeholder="Month"
                    className="border p-2 w-full"
                  />
                  <input
                    type="text"
                    name="ableToWorkDate.day"
                    value={formData.ableToWorkDate.day}
                    onChange={(e) => handleNestedChange('ableToWorkDate', 'day', e.target.value)}
                    placeholder="Day"
                    className="border p-2 w-full"
                  />
                  <input
                    type="text"
                    name="ableToWorkDate.year"
                    value={formData.ableToWorkDate.year}
                    onChange={(e) => handleNestedChange('ableToWorkDate', 'year', e.target.value)}
                    placeholder="Year"
                    className="border p-2 w-full"
                  />
                </div>
              </div>
            )}
          </div>
          
          {/* Work Related Condition */}
          <div className="mb-4">
            <label className="block font-medium mb-1">19. Are your illnesses, injuries, or conditions related to your work in any way?</label>
            <div className="flex space-x-4">
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="conditionWorkRelated"
                  value="Yes"
                  checked={formData.conditionWorkRelated === 'Yes'}
                  onChange={handleChange}
                  className="mr-2"
                />
                Yes
              </label>
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="conditionWorkRelated"
                  value="No"
                  checked={formData.conditionWorkRelated === 'No'}
                  onChange={handleChange}
                  className="mr-2"
                />
                No
              </label>
            </div>
          </div>
          
          {/* Blind/Low Vision */}
          <div className="mb-4">
            <label className="block font-medium mb-1">20. Are you blind or do you have low vision even with glasses or contacts?</label>
            <div className="flex space-x-4">
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="blindLowVision"
                  value="Yes"
                  checked={formData.blindLowVision === 'Yes'}
                  onChange={handleChange}
                  className="mr-2"
                />
                Yes
              </label>
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="blindLowVision"
                  value="No"
                  checked={formData.blindLowVision === 'No'}
                  onChange={handleChange}
                  className="mr-2"
                />
                No
              </label>
            </div>
          </div>
        </div>
        
        {/* Page 4 - Additional Information */}
        <div className="border-b pb-6 mb-6">
          <h2 className="text-lg font-bold mb-4">Additional Information</h2>
          
          {/* Other Benefits */}
          <div className="mb-4">
            <label className="block font-medium mb-1">21a. Have you filed, or do you intend to file, for any other public disability benefits (including workers' compensation, Black Lung benefits and SSI)?</label>
            <div className="flex space-x-4">
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="otherBenefitsFiled"
                  value="Yes"
                  checked={formData.otherBenefitsFiled === 'Yes'}
                  onChange={handleChange}
                  className="mr-2"
                />
                Yes
              </label>
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="otherBenefitsFiled"
                  value="No"
                  checked={formData.otherBenefitsFiled === 'No'}
                  onChange={handleChange}
                  className="mr-2"
                />
                No
              </label>
            </div>
            
            {formData.otherBenefitsFiled === 'Yes' && (
              <div className="mt-2">
                <label className="block font-medium mb-1">21b. The other public disability benefit(s) you have filed (or intend to file) for is (Check as many as apply)</label>
                <div className="space-y-2">
                  <label className="inline-flex items-center">
                    <input
                      type="checkbox"
                      name="otherBenefitsTypes"
                      value="Veterans Administration Benefits"
                      checked={formData.otherBenefitsTypes.includes('Veterans Administration Benefits')}
                      onChange={handleBenefitsTypeChange}
                      className="mr-2"
                    />
                    Veterans Administration Benefits
                  </label>
                  <label className="inline-flex items-center">
                    <input
                      type="checkbox"
                      name="otherBenefitsTypes"
                      value="Welfare"
                      checked={formData.otherBenefitsTypes.includes('Welfare')}
                      onChange={handleBenefitsTypeChange}
                      className="mr-2"
                    />
                    Welfare
                  </label>
                  <label className="inline-flex items-center">
                    <input
                      type="checkbox"
                      name="otherBenefitsTypes"
                      value="Supplemental Security Income"
                      checked={formData.otherBenefitsTypes.includes('Supplemental Security Income')}
                      onChange={handleBenefitsTypeChange}
                      className="mr-2"
                    />
                    Supplemental Security Income
                  </label>
                  <label className="inline-flex items-center">
                    <input
                      type="checkbox"
                      name="otherBenefitsTypes"
                      value="Other"
                      checked={formData.otherBenefitsTypes.includes('Other')}
                      onChange={handleBenefitsTypeChange}
                      className="mr-2"
                    />
                    Other (If "Other," complete a Workers' Compensation/Public Disability Benefit Questionnaire)
                  </label>
                </div>
              </div>
            )}
          </div>
          
          {/* Employer Payments */}
          <div className="mb-4">
            <label className="block font-medium mb-1">22a. Did you receive any money from an employer(s) on or after the date in item 8 when you became unable to work because of your illnesses, injuries, or conditions?</label>
            <div className="flex space-x-4">
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="employerPayments"
                  value="Yes"
                  checked={formData.employerPayments === 'Yes'}
                  onChange={handleChange}
                  className="mr-2"
                />
                Yes
              </label>
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="employerPayments"
                  value="No"
                  checked={formData.employerPayments === 'No'}
                  onChange={handleChange}
                  className="mr-2"
                />
                No
              </label>
            </div>
            
            {formData.employerPayments === 'Yes' && (
              <div className="mt-2 space-y-2">
                <div>
                  <label className="block font-medium mb-1">If "Yes", give the amounts</label>
                  <input
                    type="text"
                    name="employerPaymentsAmount"
                    value={formData.employerPaymentsAmount}
                    onChange={handleChange}
                    className="border p-2 w-full"
                  />
                </div>
                <div>
                  <label className="block font-medium mb-1">Explain</label>
                  <textarea
                    name="employerPaymentsExplanation"
                    value={formData.employerPaymentsExplanation}
                    onChange={handleChange}
                    className="border p-2 w-full"
                    rows={3}
                  />
                </div>
              </div>
            )}
          </div>
          
          {/* Expected Payments */}
          <div className="mb-4">
            <label className="block font-medium mb-1">22b. Do you expect to receive any additional money from an employer, such as sick pay, vacation pay, other special pay?</label>
            <div className="flex space-x-4">
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="expectedPayments"
                  value="Yes"
                  checked={formData.expectedPayments === 'Yes'}
                  onChange={handleChange}
                  className="mr-2"
                />
                Yes
              </label>
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="expectedPayments"
                  value="No"
                  checked={formData.expectedPayments === 'No'}
                  onChange={handleChange}
                  className="mr-2"
                />
                No
              </label>
            </div>
            
            {formData.expectedPayments === 'Yes' && (
              <div className="mt-2 space-y-2">
                <div>
                  <label className="block font-medium mb-1">If "Yes", give the amounts</label>
                  <input
                    type="text"
                    name="expectedPaymentsAmount"
                    value={formData.expectedPaymentsAmount}
                    onChange={handleChange}
                    className="border p-2 w-full"
                  />
                </div>
                <div>
                  <label className="block font-medium mb-1">Explain</label>
                  <textarea
                    name="expectedPaymentsExplanation"
                    value={formData.expectedPaymentsExplanation}
                    onChange={handleChange}
                    className="border p-2 w-full"
                    rows={3}
                  />
                </div>
              </div>
            )}
          </div>
          
          {/* Child Under 3 */}
          <div className="mb-4">
            <label className="block font-medium mb-1">23. Do you, or did you, have a child under age 3 (your own or your spouse's) living with you in one or more calendar years when you had no earnings?</label>
            <div className="flex space-x-4">
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="childUnder3"
                  value="Yes"
                  checked={formData.childUnder3 === 'Yes'}
                  onChange={handleChange}
                  className="mr-2"
                />
                Yes
              </label>
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="childUnder3"
                  value="No"
                  checked={formData.childUnder3 === 'No'}
                  onChange={handleChange}
                  className="mr-2"
                />
                No
              </label>
            </div>
          </div>
          
          {/* Dependent Parent */}
          <div className="mb-4">
            <label className="block font-medium mb-1">24. Do you have a dependent parent who was receiving at least one-half support from you when you became unable to work because of your disability?</label>
            <div className="flex space-x-4">
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="dependentParent"
                  value="Yes"
                  checked={formData.dependentParent === 'Yes'}
                  onChange={handleChange}
                  className="mr-2"
                />
                Yes
              </label>
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="dependentParent"
                  value="No"
                  checked={formData.dependentParent === 'No'}
                  onChange={handleChange}
                  className="mr-2"
                />
                No
              </label>
            </div>
            
            {formData.dependentParent === 'Yes' && (
              <div className="mt-2">
                <label className="block font-medium mb-1">If "Yes," enter the parent's name and address and Social Security number, if known</label>
                <textarea
                  name="dependentParentInfo"
                  value={formData.dependentParentInfo}
                  onChange={handleChange}
                  className="border p-2 w-full"
                  rows={3}
                />
              </div>
            )}
          </div>
          
          {/* Parent Benefits */}
          <div className="mb-4">
            <label className="block font-medium mb-1">25. If you were unable to work before age 22 because of an illness, injury or condition, do you have a parent (including adoptive or stepparent) or grandparent who is receiving social security retirement or disability benefits or who is deceased?</label>
            <div className="flex space-x-4">
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="parentBenefits"
                  value="Yes"
                  checked={formData.parentBenefits === 'Yes'}
                  onChange={handleChange}
                  className="mr-2"
                />
                Yes
              </label>
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="parentBenefits"
                  value="No"
                  checked={formData.parentBenefits === 'No'}
                  onChange={handleChange}
                  className="mr-2"
                />
                No
              </label>
              <label className="inline-flex items-center">
                <input
                  type="radio"
                  name="parentBenefits"
                  value="Unknown"
                  checked={formData.parentBenefits === 'Unknown'}
                  onChange={handleChange}
                  className="mr-2"
                />
                Unknown
              </label>
            </div>
            
            {formData.parentBenefits === 'Yes' && (
              <div className="mt-2">
                <label className="block font-medium mb-1">If yes, enter the name(s) and Social Security number, if known. If unknown, check "Unknown"</label>
                <textarea
                  name="parentBenefitsInfo"
                  value={formData.parentBenefitsInfo}
                  onChange={handleChange}
                  className="border p-2 w-full"
                  rows={3}
                />
              </div>
            )}
          </div>
        </div>
        
        {/* Page 5 - Remarks and Signature */}
         <div className="border-b pb-6 mb-6">
          <h2 className="text-lg font-bold mb-4">Remarks and Signature</h2>

          {/* Remarks */}
          <div className="mb-4">
            <label className="block font-medium mb-1">REMARKS</label>
            <textarea
              name="remarks"
              value={formData.remarks}
              onChange={handleChange}
              className="border p-2 w-full"
              rows={6}
            />
          </div>

          {/* Declaration */}
          <div className="mb-4 p-4 bg-gray-100 rounded">
            <p className="italic">
              I declare under penalty of perjury that I have examined all the information on this form, and on any accompanying statements or forms, and it is true and correct to the best of my knowledge.
            </p>
          </div>

          {/* Applicant Signature */}
          <div className="mb-4">
            <label className="block font-medium mb-1">SIGNATURE OF APPLICANT</label>
            <div className="border p-2 mb-2">
              <SignatureCanvas
                ref={applicantSigPad}
                canvasProps={{ width: 500, height: 150, className: 'sigCanvas border' }}
              />
            </div>
            <div className="flex space-x-2">
              <button
                type="button"
                onClick={saveApplicantSignature}
                className="bg-blue-500 text-white px-3 py-1 rounded text-sm"
              >
                Save Signature
              </button>
              <button
                type="button"
                onClick={clearApplicantSignature}
                className="bg-gray-500 text-white px-3 py-1 rounded text-sm"
              >
                Clear
              </button>
            </div>
            <p className="text-sm">(First name, middle initial, last name)</p>

            <div className="mt-4">
              <label className="block font-medium mb-1">Date (Month, Day, Year)</label>
              <div className="grid grid-cols-3 gap-4 w-64">
                <input
                  type="text"
                  name="signatureDate.month"
                  value={formData.signatureDate.month}
                  onChange={(e) => handleNestedChange('signatureDate', 'month', e.target.value)}
                  placeholder="Month"
                  className="border p-2 w-full"
                />
                <input
                  type="text"
                  name="signatureDate.day"
                  value={formData.signatureDate.day}
                  onChange={(e) => handleNestedChange('signatureDate', 'day', e.target.value)}
                  placeholder="Day"
                  className="border p-2 w-full"
                />
                <input
                  type="text"
                  name="signatureDate.year"
                  value={formData.signatureDate.year}
                  onChange={(e) => handleNestedChange('signatureDate', 'year', e.target.value)}
                  placeholder="Year"
                  className="border p-2 w-full"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="block font-medium mb-1">Telephone Number(s)</label>
              <div className="flex items-center">
                <span className="mr-2">(</span>
                <input
                  type="text"
                  name="phoneNumber.area"
                  value={formData.phoneNumber.area}
                  onChange={(e) => handleNestedChange('phoneNumber', 'area', e.target.value)}
                  placeholder="Area"
                  className="border p-2 w-16"
                />
                <span className="mx-2">)</span>
                <input
                  type="text"
                  name="phoneNumber.number"
                  value={formData.phoneNumber.number}
                  onChange={(e) => handleNestedChange('phoneNumber', 'number', e.target.value)}
                  placeholder="Number"
                  className="border p-2 flex-grow"
                />
              </div>
            </div>
          </div>

          {/* Witnesses */}
          <div className="mb-4">
            <p className="mb-4">
              Witnesses are required ONLY if this application has been signed by mark (X) above.
            </p>

            <div className="space-y-4">
              <div>
                <label className="block font-medium mb-1">1. Signature of Witness</label>
                <div className="border p-2 mb-2">
                  <SignatureCanvas
                    ref={witness1SigPad}
                    canvasProps={{ width: 500, height: 150, className: 'sigCanvas border' }}
                  />
                </div>
                <div className="flex space-x-2">
                  <button
                    type="button"
                    onClick={saveWitness1Signature}
                    className="bg-blue-500 text-white px-3 py-1 rounded text-sm"
                  >
                    Save Signature
                  </button>
                  <button
                    type="button"
                    onClick={clearWitness1Signature}
                    className="bg-gray-500 text-white px-3 py-1 rounded text-sm"
                  >
                    Clear
                  </button>
                </div>
                <label className="block font-medium mb-1 mt-2">Address</label>
                <textarea
                  name="witness1.address"
                  value={formData.witness1.address}
                  onChange={(e) => handleNestedChange('witness1', 'address', e.target.value)}
                  className="border p-2 w-full"
                  rows={2}
                />
              </div>

              <div>
                <label className="block font-medium mb-1">2. Signature of Witness</label>
                <div className="border p-2 mb-2">
                  <SignatureCanvas
                    ref={witness2SigPad}
                    canvasProps={{ width: 500, height: 150, className: 'sigCanvas border' }}
                  />
                </div>
                <div className="flex space-x-2">
                  <button
                    type="button"
                    onClick={saveWitness2Signature}
                    className="bg-blue-500 text-white px-3 py-1 rounded text-sm"
                  >
                    Save Signature
                  </button>
                  <button
                    type="button"
                    onClick={clearWitness2Signature}
                    className="bg-gray-500 text-white px-3 py-1 rounded text-sm"
                  >
                    Clear
                  </button>
                </div>
                <label className="block font-medium mb-1 mt-2">Address</label>
                <textarea
                  name="witness2.address"
                  value={formData.witness2.address}
                  onChange={(e) => handleNestedChange('witness2', 'address', e.target.value)}
                  className="border p-2 w-full"
                  rows={2}
                />
              </div>
            </div>
          </div>
        </div>
        
        {/* Submit Button */}
        <div className="text-center">
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Submit Application
          </button>
        </div>
      </form>
    </div>
  );
};

export default DisabilityForm;