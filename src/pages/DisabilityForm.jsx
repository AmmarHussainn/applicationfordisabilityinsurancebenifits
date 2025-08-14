// import React, { useState } from 'react';

// const DisabilityForm = () => {
//   const OTHER_BENEFIT_VALUE = 'Other (If "Other," complete a Workers\' Compensation/Public Disability Benefit Questionnaire)';

//   const [formData, setFormData] = useState({
//     firstName: 'asd',
//     middleName: 'asd',
//     lastName: 'asd',
//     ssn: '325-36-2132',
//     englishPreferred: 'No',
//     preferredSpeakLanguage: 'asdasd',
//     preferredWriteLanguage: 'asdasdas',
//     dob: { month: '12', day: '22', year: '2001' },
//     birthPlace: 'asdasd',
//     usCitizen: true,
//     alienLawfullyPresent: false,
//     lawfullyAdmittedDate: { month: '08', day: '13', year: '2025' },
//     birthName: 'Stuart Price',
//     usedOtherNames: true,
//     otherNames: 'sdffs',
//     usedOtherSSN: true,
//     otherSSN: '222-22-2222',
//     disabilitySevereDate: 'scdscsa',
//     railroadWork: true,
//     foreignCredits: true,
//     foreignCountries: 'eswdwdewdewdewd',
//     pensionEntitled: true,
//     pensionDetails: {
//       entitledBegin: 'sdcc',
//       entitledYear: 'sdsf',
//       eligibleBegin: 'cdsc',
//       eligibleYear: 'wdeewd',
//     },
//     everMarried: true,
//     currentlyMarried: true,
//     spouseName: 'asdasd',
//     marriageDate: { month: '08', day: '01', year: '2025' },
//     marriagePlace: 'asdasd',
//     marriagePerformedBy: 'Other (Explain in Remarks)',
//     spouseDob: '12-31-2002',
//     spouseSSN: '12-31-2002',
//     previousMarriageNone: false,
//     prevSpouseName: 'asdasd',
//     prevMarriageDate: { month: '12', day: '31', year: '2002' },
//     prevMarriagePlace: 'Los Angeles',
//     prevDivorceDate: { month: '12', day: '31', year: '2002' },
//     prevDivorcePlace: 'asdasd',
//     prevMarriagePerformedBy: 'Clergyman or public official',
//     prevSpouseDob: '12-31-2002',
//     prevSpouseDeathDate: { month: '12', day: '31', year: '2002' },
//     prevSpouseSSN: '2132131211',
//     childrenNames: 'sadasd',
//     coveredAllYears: false,
//     uncoveredYears: 'asdasd',
//     workedRecently: true,
//     employers: [
//       {
//         nameAddress: 'asdasd',
//         fromMonth: '1231',
//         fromYear: '1233',
//         toMonth: '12',
//         toYear: '123123',
//       },
//       {
//         nameAddress: 'asdasdasd',
//         fromMonth: '1233',
//         fromYear: '123123',
//         toMonth: '123',
//         toYear: '123123',
//       },
//       {
//         nameAddress: 'asdasd',
//         fromMonth: '12',
//         fromYear: '1233',
//         toMonth: '12',
//         toYear: '123123',
//       },
//     ],
//     selfEmployed: true,
//     selfEmploymentYear: 'This year',
//     businessName: '123213',
//     earningsOver400: false,
//     netEarnings: '123',
//     estimatedEarnings: '1123123',
//     businessType: 'asd',
//     businessIncome: '$123213',
//     stillDisabled: false,
//     ableToWorkDate: null,
//     workRelated: true,
//     blind: false,
//     otherBenefitsFiled: true,
//     otherBenefitsTypes: [
//       'Veterans Administration Benefits',
//       'Welfare',
//       'Supplemental Security Income',
//       'Other (If "Other," complete a Workers\' Compensation/Public Disability Benefit Questionnaire)',
//     ],
//     receivedEmployerMoney: true,
//     employerAmounts: 'asdasd',
//     expectMoreMoney: true,
//     expectedAmounts: 'yes',
//     employerMoneyExplanation: 'asdasd',
//     childUnder3: true,
//     dependentParent: false,
//     parentInfo: 'asdasd',
//     parentBenefits: ['Yes', 'No', 'Unknown'],
//     parentDetails: 'asdasd',
//     remarks: '24: No, asdasd\n\n25: Yes, No, Unknown, asdasd\n\n22a: asdasd\n\n22b: asd',
//     signature: 'https://www.jotform.com/uploads/linerlegal/252101421160436/6309801631212413496/6309801631212413496_signature_250.png',
//     signatureDate: { month: '08', day: '14', year: '2025' },
//     phoneNumber: { area: '1231', number: '123123213' },
//     routingNumber: '123213',
//     accountNumber: '123213123',
//     accountType: 'Checking',
//     enrollDirectExpress: true,
//     address: {
//       line1: '12213',
//       line2: '123123',
//       cityState: '213213',
//       zip: '123213',
//       county: '123123',
//     },
//     witness1Signature: 'https://www.jotform.com/uploads/linerlegal/252101421160436/6309801631212413496/6309801631212413496_signature_260.png',
//     witness1Address: '123123',
//     witness2Signature: 'https://www.jotform.com/uploads/linerlegal/252101421160436/6309801631212413496/6309801631212413496_signature_262.png',
//     witness2Address: '213123213',
//   });

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: type === 'checkbox' ? checked : value,
//     }));
//   };

//   const handleNestedChange = (parent, field, value) => {
//     setFormData((prev) => ({
//       ...prev,
//       [parent]: {
//         ...prev[parent],
//         [field]: value,
//       },
//     }));
//   };

//   const handleArrayChange = (arrayName, index, field, value) => {
//     setFormData((prev) => {
//       const newArray = [...prev[arrayName]];
//       newArray[index] = {
//         ...newArray[index],
//         [field]: value,
//       };
//       return {
//         ...prev,
//         [arrayName]: newArray,
//       };
//     });
//   };

//   const handleCheckboxArrayChange = (arrayName, value) => {
//     const newArray = formData[arrayName].includes(value)
//       ? formData[arrayName].filter((item) => item !== value)
//       : [...formData[arrayName], value];
//     setFormData((prev) => ({
//       ...prev,
//       [arrayName]: newArray,
//     }));
//   };




//    const handleSubmit = async (e) => {
//     console.log( "Form Data",formData);
//     e.preventDefault();
//     try {
//       const response = await fetch('https://api.jotform.com/form/252101421160436/submissions?apiKey=07c05b71d9b676d89fe92feaa1b77979', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(formData),
//       });
//       if (response.ok) {
//         alert('Form submitted successfully!');
//       } else {
//         alert('Error submitting form.');
//       }
//     } catch (error) {
//       console.error('Submission error:', error);
//       alert('Error submitting form.');
//     }
//   };

//   return (
//     <div className="max-w-4xl mx-auto p-5 font-sans">
//       <div className="text-center mb-8">
//         <h1 className="text-2xl font-bold mb-4">APPLICATION FOR DISABILITY INSURANCE BENEFITS</h1>
//         <p>
//           I apply for a period of disability and/or all insurance benefits for which I am eligible under Title II and Part A of Title XVIII of the Social Security Act, as presently amended.
//         </p>
//       </div>
//       <form onSubmit={handleSubmit}>
//         {/* Section 1: Personal Information */}
//         <div className="mb-10 pb-5 border-b border-gray-200">
//           <h2 className="text-lg font-semibold mb-4">1. Your Name:</h2>
//           <div className="flex gap-4 mb-4">
//             <div className="flex-1">
//               <label className="block mb-2">First Name</label>
//               <input
//                 type="text"
//                 name="firstName"
//                 value={formData.firstName}
//                 onChange={handleChange}
//                 className="w-full p-2 border rounded"
//               />
//             </div>
//             <div className="flex-1">
//               <label className="block mb-2">Middle Name</label>
//               <input
//                 type="text"
//                 name="middleName"
//                 value={formData.middleName}
//                 onChange={handleChange}
//                 className="w-full p-2 border rounded"
//               />
//             </div>
//             <div className="flex-1">
//               <label className="block mb-2">Last Name</label>
//               <input
//                 type="text"
//                 name="lastName"
//                 value={formData.lastName}
//                 onChange={handleChange}
//                 className="w-full p-2 border rounded"
//               />
//             </div>
//           </div>
//           <div className="mb-4">
//             <h2 className="text-lg font-semibold mb-2">2. Your Social Security Number:</h2>
//             <input
//               type="text"
//               name="ssn"
//               value={formData.ssn}
//               onChange={handleChange}
//               pattern="\d{3}-\d{2}-\d{4}"
//               placeholder="XXX-XX-XXXX"
//               className="w-full p-2 border rounded"
//             />
//           </div>
//           <div className="mb-4">
//             <h2 className="text-lg font-semibold mb-2">3. Is English your preferred language?</h2>
//             <label className="inline-flex items-center gap-2 mr-4">
//               <input
//                 type="radio"
//                 name="englishPreferred"
//                 value="Yes"
//                 checked={formData.englishPreferred === 'Yes'}
//                 onChange={handleChange}
//                 className="h-4 w-4"
//               />
//               Yes
//             </label>
//             <label className="inline-flex items-center gap-2">
//               <input
//                 type="radio"
//                 name="englishPreferred"
//                 value="No"
//                 checked={formData.englishPreferred === 'No'}
//                 onChange={handleChange}
//                 className="h-4 w-4"
//               />
//               No
//             </label>
//           </div>
//           {formData.englishPreferred === 'No' && (
//             <>
//               <div className="mb-4">
//                 <h2 className="text-lg font-semibold mb-2">Which language do you prefer to speak?</h2>
//                 <input
//                   type="text"
//                   name="preferredSpeakLanguage"
//                   value={formData.preferredSpeakLanguage}
//                   onChange={handleChange}
//                   className="w-full p-2 border rounded"
//                 />
//               </div>
//               <div className="mb-4">
//                 <h2 className="text-lg font-semibold mb-2">Which language do you prefer to write?</h2>
//                 <input
//                   type="text"
//                   name="preferredWriteLanguage"
//                   value={formData.preferredWriteLanguage}
//                   onChange={handleChange}
//                   className="w-full p-2 border rounded"
//                 />
//               </div>
//             </>
//           )}
//           <div className="mb-4">
//             <h2 className="text-lg font-semibold mb-2">4a. Your date of birth:</h2>
//             <div className="flex gap-2">
//               <input
//                 type="text"
//                 name="dobMonth"
//                 value={formData.dob.month}
//                 onChange={(e) => handleNestedChange('dob', 'month', e.target.value)}
//                 placeholder="MM"
//                 maxLength="2"
//                 className="w-16 p-2 border rounded"
//               />
//               <input
//                 type="text"
//                 name="dobDay"
//                 value={formData.dob.day}
//                 onChange={(e) => handleNestedChange('dob', 'day', e.target.value)}
//                 placeholder="DD"
//                 maxLength="2"
//                 className="w-16 p-2 border rounded"
//               />
//               <input
//                 type="text"
//                 name="dobYear"
//                 value={formData.dob.year}
//                 onChange={(e) => handleNestedChange('dob', 'year', e.target.value)}
//                 placeholder="YYYY"
//                 maxLength="4"
//                 className="w-24 p-2 border rounded"
//               />
//             </div>
//           </div>
//           <div className="mb-4">
//             <h2 className="text-lg font-semibold mb-2">4b. Name of city and state or foreign country where you were born:</h2>
//             <input
//               type="text"
//               name="birthPlace"
//               value={formData.birthPlace}
//               onChange={handleChange}
//               className="w-full p-2 border rounded"
//             />
//           </div>
//           <div className="mb-4">
//             <h2 className="text-lg font-semibold mb-2">5a. Are you a U.S. citizen?</h2>
//             <label className="inline-flex items-center gap-2">
//               <input
//                 type="checkbox"
//                 name="usCitizen"
//                 checked={formData.usCitizen}
//                 onChange={(e) => setFormData({ ...formData, usCitizen: e.target.checked })}
//                 className="h-4 w-4"
//               />
//               Yes
//             </label>
//           </div>
//           {!formData.usCitizen && (
//             <>
//               <div className="mb-4">
//                 <h2 className="text-lg font-semibold mb-2">5b. Are you an alien lawfully present in the U.S.?</h2>
//                 <label className="inline-flex items-center gap-2">
//                   <input
//                     type="checkbox"
//                     name="alienLawfullyPresent"
//                     checked={formData.alienLawfullyPresent}
//                     onChange={(e) => setFormData({ ...formData, alienLawfullyPresent: e.target.checked })}
//                     className="h-4 w-4"
//                   />
//                   Yes
//                 </label>
//               </div>
//               {formData.alienLawfullyPresent && (
//                 <div className="mb-4">
//                   <h2 className="text-lg font-semibold mb-2">5c. When were you lawfully admitted to the U.S.?</h2>
//                   <div className="flex gap-2">
//                     <input
//                       type="text"
//                       name="lawfullyAdmittedMonth"
//                       value={formData.lawfullyAdmittedDate.month}
//                       onChange={(e) => handleNestedChange('lawfullyAdmittedDate', 'month', e.target.value)}
//                       placeholder="MM"
//                       maxLength="2"
//                       className="w-16 p-2 border rounded"
//                     />
//                     <input
//                       type="text"
//                       name="lawfullyAdmittedDay"
//                       value={formData.lawfullyAdmittedDate.day}
//                       onChange={(e) => handleNestedChange('lawfullyAdmittedDate', 'day', e.target.value)}
//                       placeholder="DD"
//                       maxLength="2"
//                       className="w-16 p-2 border rounded"
//                     />
//                     <input
//                       type="text"
//                       name="lawfullyAdmittedYear"
//                       value={formData.lawfullyAdmittedDate.year}
//                       onChange={(e) => handleNestedChange('lawfullyAdmittedDate', 'year', e.target.value)}
//                       placeholder="YYYY"
//                       maxLength="4"
//                       className="w-24 p-2 border rounded"
//                     />
//                   </div>
//                 </div>
//               )}
//             </>
//           )}
//         </div>

//         {/* Section 2: Name Information */}
//         <div className="mb-10 pb-5 border-b border-gray-200">
//           <h2 className="text-lg font-semibold mb-4">6a. Enter your name at birth if different from above:</h2>
//           <input
//             type="text"
//             name="birthName"
//             value={formData.birthName}
//             onChange={handleChange}
//             className="w-full p-2 border rounded mb-4"
//           />
//           <div className="mb-4">
//             <h2 className="text-lg font-semibold mb-2">6b. Have you used any other names?</h2>
//             <label className="inline-flex items-center gap-2">
//               <input
//                 type="checkbox"
//                 name="usedOtherNames"
//                 checked={formData.usedOtherNames}
//                 onChange={(e) => setFormData({ ...formData, usedOtherNames: e.target.checked })}
//                 className="h-4 w-4"
//               />
//               Yes
//             </label>
//           </div>
//           {formData.usedOtherNames && (
//             <div className="mb-4">
//               <h2 className="text-lg font-semibold mb-2">6c. Other name(s) used:</h2>
//               <input
//                 type="text"
//                 name="otherNames"
//                 value={formData.otherNames}
//                 onChange={handleChange}
//                 className="w-full p-2 border rounded"
//               />
//             </div>
//           )}
//           <div className="mb-4">
//             <h2 className="text-lg font-semibold mb-2">7a. Have you used any other Social Security number(s)?</h2>
//             <label className="inline-flex items-center gap-2">
//               <input
//                 type="checkbox"
//                 name="usedOtherSSN"
//                 checked={formData.usedOtherSSN}
//                 onChange={(e) => setFormData({ ...formData, usedOtherSSN: e.target.checked })}
//                 className="h-4 w-4"
//               />
//               Yes
//             </label>
//           </div>
//           {formData.usedOtherSSN && (
//             <div className="mb-4">
//               <h2 className="text-lg font-semibold mb-2">7b. Enter Social Security number(s) used:</h2>
//               <input
//                 type="text"
//                 name="otherSSN"
//                 value={formData.otherSSN}
//                 onChange={handleChange}
//                 pattern="\d{3}-\d{2}-\d{4}"
//                 placeholder="XXX-XX-XXXX"
//                 className="w-full p-2 border rounded"
//               />
//             </div>
//           )}
//         </div>

//         {/* Section 3: Disability Information */}
//         <div className="mb-10 pb-5 border-b border-gray-200">
//           <h2 className="text-lg font-semibold mb-4">8. When do you believe your condition(s) became severe enough to keep you from working?</h2>
//           <input
//             type="text"
//             name="disabilitySevereDate"
//             value={formData.disabilitySevereDate}
//             onChange={handleChange}
//             className="w-full p-2 border rounded mb-4"
//           />
//           <div className="mb-4">
//             <h2 className="text-lg font-semibold mb-2">9. Did you or your spouse (or prior spouse) work in the railroad industry for 5 years or more?</h2>
//             <label className="inline-flex items-center gap-2">
//               <input
//                 type="checkbox"
//                 name="railroadWork"
//                 checked={formData.railroadWork}
//                 onChange={(e) => setFormData({ ...formData, railroadWork: e.target.checked })}
//                 className="h-4 w-4"
//               />
//               Yes
//             </label>
//           </div>
//         </div>

//         {/* Section 4: International Benefits */}
//         <div className="mb-10 pb-5 border-b border-gray-200">
//           <div className="mb-4">
//             <h2 className="text-lg font-semibold mb-2">10a. Do you have Social Security credits under another country's Social Security System?</h2>
//             <label className="inline-flex items-center gap-2">
//               <input
//                 type="checkbox"
//                 name="foreignCredits"
//                 checked={formData.foreignCredits}
//                 onChange={(e) => setFormData({ ...formData, foreignCredits: e.target.checked })}
//                 className="h-4 w-4"
//               />
//               Yes
//             </label>
//           </div>
//           {formData.foreignCredits && (
//             <div className="mb-4">
//               <h2 className="text-lg font-semibold mb-2">10b. List the country(ies):</h2>
//               <textarea
//                 name="foreignCountries"
//                 value={formData.foreignCountries}
//                 onChange={handleChange}
//                 className="w-full p-2 border rounded min-h-[80px]"
//               />
//             </div>
//           )}
//           <div className="mb-4">
//             <h2 className="text-lg font-semibold mb-2">11a. Are you entitled to, or do you expect to be entitled to, a pension or annuity?</h2>
//             <label className="inline-flex items-center gap-2">
//               <input
//                 type="checkbox"
//                 name="pensionEntitled"
//                 checked={formData.pensionEntitled}
//                 onChange={(e) => setFormData({ ...formData, pensionEntitled: e.target.checked })}
//                 className="h-4 w-4"
//               />
//               Yes
//             </label>
//           </div>
//           {formData.pensionEntitled && (
//             <div className="mb-4">
//               <h2 className="text-lg font-semibold mb-2">Pension Details:</h2>
//               <div className="mb-2">
//                 <label className="block mb-2">I became entitled, or expect to become entitled, beginning</label>
//                 <div className="flex gap-2">
//                   <input
//                     type="text"
//                     name="entitledBegin"
//                     value={formData.pensionDetails.entitledBegin}
//                     onChange={(e) => handleNestedChange('pensionDetails', 'entitledBegin', e.target.value)}
//                     className="w-24 p-2 border rounded"
//                   />
//                   <input
//                     type="text"
//                     name="entitledYear"
//                     value={formData.pensionDetails.entitledYear}
//                     onChange={(e) => handleNestedChange('pensionDetails', 'entitledYear', e.target.value)}
//                     className="w-24 p-2 border rounded"
//                   />
//                 </div>
//               </div>
//               <div className="mb-2">
//                 <label className="block mb-2">I became eligible, or expect to become eligible, beginning</label>
//                 <div className="flex gap-2">
//                   <input
//                     type="text"
//                     name="eligibleBegin"
//                     value={formData.pensionDetails.eligibleBegin}
//                     onChange={(e) => handleNestedChange('pensionDetails', 'eligibleBegin', e.target.value)}
//                     className="w-24 p-2 border rounded"
//                   />
//                   <input
//                     type="text"
//                     name="eligibleYear"
//                     value={formData.pensionDetails.eligibleYear}
//                     onChange={(e) => handleNestedChange('pensionDetails', 'eligibleYear', e.target.value)}
//                     className="w-24 p-2 border rounded"
//                   />
//                 </div>
//               </div>
//               <p className="text-sm text-gray-600">
//                 I AGREE TO PROMPTLY NOTIFY the Social Security Administration if I become entitled to a pension or annuity based on my employment not covered by Social Security, or if such pension or annuity stops.
//               </p>
//             </div>
//           )}
//         </div>

//         {/* Section 5: Marital Information */}
//         <div className="mb-10 pb-5 border-b border-gray-200">
//           <div className="mb-4">
//             <h2 className="text-lg font-semibold mb-2">12a. Have you ever been married?</h2>
//             <label className="inline-flex items-center gap-2">
//               <input
//                 type="checkbox"
//                 name="everMarried"
//                 checked={formData.everMarried}
//                 onChange={(e) => setFormData({ ...formData, everMarried: e.target.checked })}
//                 className="h-4 w-4"
//               />
//               Yes
//             </label>
//           </div>
//           {formData.everMarried && (
//             <>
//               <div className="mb-4">
//                 <h2 className="text-lg font-semibold mb-2">12b. Are you currently married?</h2>
//                 <label className="inline-flex items-center gap-2">
//                   <input
//                     type="checkbox"
//                     name="currentlyMarried"
//                     checked={formData.currentlyMarried}
//                     onChange={(e) => setFormData({ ...formData, currentlyMarried: e.target.checked })}
//                     className="h-4 w-4"
//                   />
//                   Yes
//                 </label>
//               </div>
//               {formData.currentlyMarried && (
//                 <>
//                   <div className="mb-4">
//                     <h2 className="text-lg font-semibold mb-2">Spouse's name (including maiden name):</h2>
//                     <input
//                       type="text"
//                       name="spouseName"
//                       value={formData.spouseName}
//                       onChange={handleChange}
//                       className="w-full p-2 border rounded"
//                     />
//                   </div>
//                   <div className="mb-4">
//                     <h2 className="text-lg font-semibold mb-2">When:</h2>
//                     <div className="flex gap-2">
//                       <input
//                         type="text"
//                         name="marriageMonth"
//                         value={formData.marriageDate.month}
//                         onChange={(e) => handleNestedChange('marriageDate', 'month', e.target.value)}
//                         placeholder="MM"
//                         maxLength="2"
//                         className="w-16 p-2 border rounded"
//                       />
//                       <input
//                         type="text"
//                         name="marriageDay"
//                         value={formData.marriageDate.day}
//                         onChange={(e) => handleNestedChange('marriageDate', 'day', e.target.value)}
//                         placeholder="DD"
//                         maxLength="2"
//                         className="w-16 p-2 border rounded"
//                       />
//                       <input
//                         type="text"
//                         name="marriageYear"
//                         value={formData.marriageDate.year}
//                         onChange={(e) => handleNestedChange('marriageDate', 'year', e.target.value)}
//                         placeholder="YYYY"
//                         maxLength="4"
//                         className="w-24 p-2 border rounded"
//                       />
//                     </div>
//                   </div>
//                   <div className="mb-4">
//                     <h2 className="text-lg font-semibold mb-2">Where (Name of City and State):</h2>
//                     <input
//                       type="text"
//                       name="marriagePlace"
//                       value={formData.marriagePlace}
//                       onChange={handleChange}
//                       className="w-full p-2 border rounded"
//                     />
//                   </div>
//                   <div className="mb-4">
//                     <h2 className="text-lg font-semibold mb-2">Marriage performed by:</h2>
//                     <label className="inline-flex items-center gap-2 mr-4">
//                       <input
//                         type="radio"
//                         name="marriagePerformedBy"
//                         value="Clergyman or public official"
//                         checked={formData.marriagePerformedBy === 'Clergyman or public official'}
//                         onChange={handleChange}
//                         className="h-4 w-4"
//                       />
//                       Clergyman or public official
//                     </label>
//                     <label className="inline-flex items-center gap-2">
//                       <input
//                         type="radio"
//                         name="marriagePerformedBy"
//                         value="Other (Explain in Remarks)"
//                         checked={formData.marriagePerformedBy === 'Other (Explain in Remarks)'}
//                         onChange={handleChange}
//                         className="h-4 w-4"
//                       />
//                       Other (Explain in Remarks)
//                     </label>
//                   </div>
//                   <div className="mb-4">
//                     <h2 className="text-lg font-semibold mb-2">Spouse's date of birth (or age):</h2>
//                     <input
//                       type="text"
//                       name="spouseDob"
//                       value={formData.spouseDob}
//                       onChange={handleChange}
//                       className="w-full p-2 border rounded"
//                     />
//                   </div>
//                   <div className="mb-4">
//                     <h2 className="text-lg font-semibold mb-2">Spouse's Social Security Number:</h2>
//                     <input
//                       type="text"
//                       name="spouseSSN"
//                       value={formData.spouseSSN}
//                       onChange={handleChange}
//                       className="w-full p-2 border rounded"
//                     />
//                   </div>
//                 </>
//               )}
//               <div className="mb-4">
//                 <h3 className="text-lg font-semibold mb-2">12c. Enter information about any other marriage if you:</h3>
//                 <ul className="list-disc pl-6 mb-2">
//                   <li>Had a marriage that lasted at least 10 years; or</li>
//                   <li>Had a marriage that ended due to the death of your spouse, regardless of duration; or</li>
//                   <li>Were divorced, remarried the same individual within the year immediately following the year of the divorce, and the combined period of marriage totaled 10 years or more.</li>
//                 </ul>
//                 <label className="inline-flex items-center gap-2">
//                   <input
//                     type="checkbox"
//                     name="previousMarriageNone"
//                     checked={formData.previousMarriageNone}
//                     onChange={(e) => setFormData({ ...formData, previousMarriageNone: e.target.checked })}
//                     className="h-4 w-4"
//                   />
//                   If none, check "None."
//                 </label>
//               </div>
//               {!formData.previousMarriageNone && (
//                 <>
//                   <div className="mb-4">
//                     <h2 className="text-lg font-semibold mb-2">Spouse's name (including maiden name):</h2>
//                     <input
//                       type="text"
//                       name="prevSpouseName"
//                       value={formData.prevSpouseName}
//                       onChange={handleChange}
//                       className="w-full p-2 border rounded"
//                     />
//                   </div>
//                   <div className="mb-4">
//                     <h2 className="text-lg font-semibold mb-2">When:</h2>
//                     <div className="flex gap-2">
//                       <input
//                         type="text"
//                         name="prevMarriageMonth"
//                         value={formData.prevMarriageDate.month}
//                         onChange={(e) => handleNestedChange('prevMarriageDate', 'month', e.target.value)}
//                         placeholder="MM"
//                         maxLength="2"
//                         className="w-16 p-2 border rounded"
//                       />
//                       <input
//                         type="text"
//                         name="prevMarriageDay"
//                         value={formData.prevMarriageDate.day}
//                         onChange={(e) => handleNestedChange('prevMarriageDate', 'day', e.target.value)}
//                         placeholder="DD"
//                         maxLength="2"
//                         className="w-16 p-2 border rounded"
//                       />
//                       <input
//                         type="text"
//                         name="prevMarriageYear"
//                         value={formData.prevMarriageDate.year}
//                         onChange={(e) => handleNestedChange('prevMarriageDate', 'year', e.target.value)}
//                         placeholder="YYYY"
//                         maxLength="4"
//                         className="w-24 p-2 border rounded"
//                       />
//                     </div>
//                   </div>
//                   <div className="mb-4">
//                     <h2 className="text-lg font-semibold mb-2">Where (Name of City and State):</h2>
//                     <input
//                       type="text"
//                       name="prevMarriagePlace"
//                       value={formData.prevMarriagePlace}
//                       onChange={handleChange}
//                       className="w-full p-2 border rounded"
//                     />
//                   </div>
//                   <div className="mb-4">
//                     <h2 className="text-lg font-semibold mb-2">Date of divorce:</h2>
//                     <div className="flex gap-2">
//                       <input
//                         type="text"
//                         name="prevDivorceMonth"
//                         value={formData.prevDivorceDate.month}
//                         onChange={(e) => handleNestedChange('prevDivorceDate', 'month', e.target.value)}
//                         placeholder="MM"
//                         maxLength="2"
//                         className="w-16 p-2 border rounded"
//                       />
//                       <input
//                         type="text"
//                         name="prevDivorceDay"
//                         value={formData.prevDivorceDate.day}
//                         onChange={(e) => handleNestedChange('prevDivorceDate', 'day', e.target.value)}
//                         placeholder="DD"
//                         maxLength="2"
//                         className="w-16 p-2 border rounded"
//                       />
//                       <input
//                         type="text"
//                         name="prevDivorceYear"
//                         value={formData.prevDivorceDate.year}
//                         onChange={(e) => handleNestedChange('prevDivorceDate', 'year', e.target.value)}
//                         placeholder="YYYY"
//                         maxLength="4"
//                         className="w-24 p-2 border rounded"
//                       />
//                     </div>
//                   </div>
//                   <div className="mb-4">
//                     <h2 className="text-lg font-semibold mb-2">Where (Name of City and State):</h2>
//                     <input
//                       type="text"
//                       name="prevDivorcePlace"
//                       value={formData.prevDivorcePlace}
//                       onChange={handleChange}
//                       className="w-full p-2 border rounded"
//                     />
//                   </div>
//                   <div className="mb-4">
//                     <h2 className="text-lg font-semibold mb-2">Marriage performed by:</h2>
//                     <label className="inline-flex items-center gap-2">
//                       <input
//                         type="radio"
//                         name="prevMarriagePerformedBy"
//                         value="Clergyman or public official"
//                         checked={formData.prevMarriagePerformedBy === 'Clergyman or public official'}
//                         onChange={handleChange}
//                         className="h-4 w-4"
//                       />
//                       Clergyman or public official
//                     </label>
//                   </div>
//                   <div className="mb-4">
//                     <h2 className="text-lg font-semibold mb-2">Spouse's date of birth (or age):</h2>
//                     <input
//                       type="text"
//                       name="prevSpouseDob"
//                       value={formData.prevSpouseDob}
//                       onChange={handleChange}
//                       className="w-full p-2 border rounded"
//                     />
//                   </div>
//                   <div className="mb-4">
//                     <h2 className="text-lg font-semibold mb-2">Date of spouse's death:</h2>
//                     <div className="flex gap-2">
//                       <input
//                         type="text"
//                         name="prevSpouseDeathMonth"
//                         value={formData.prevSpouseDeathDate.month}
//                         onChange={(e) => handleNestedChange('prevSpouseDeathDate', 'month', e.target.value)}
//                         placeholder="MM"
//                         maxLength="2"
//                         className="w-16 p-2 border rounded"
//                       />
//                       <input
//                         type="text"
//                         name="prevSpouseDeathDay"
//                         value={formData.prevSpouseDeathDate.day}
//                         onChange={(e) => handleNestedChange('prevSpouseDeathDate', 'day', e.target.value)}
//                         placeholder="DD"
//                         maxLength="2"
//                         className="w-16 p-2 border rounded"
//                       />
//                       <input
//                         type="text"
//                         name="prevSpouseDeathYear"
//                         value={formData.prevSpouseDeathDate.year}
//                         onChange={(e) => handleNestedChange('prevSpouseDeathDate', 'year', e.target.value)}
//                         placeholder="YYYY"
//                         maxLength="4"
//                         className="w-24 p-2 border rounded"
//                       />
//                     </div>
//                   </div>
//                   <div className="mb-4">
//                     <h2 className="text-lg font-semibold mb-2">Spouse's Social Security Number (If none or unknown, so indicate):</h2>
//                     <input
//                       type="text"
//                       name="prevSpouseSSN"
//                       value={formData.prevSpouseSSN}
//                       onChange={handleChange}
//                       className="w-full p-2 border rounded"
//                     />
//                   </div>
//                 </>
//               )}
//             </>
//           )}
//         </div>

//         {/* Section 6: Children Information */}
//         <div className="mb-10 pb-5 border-b border-gray-200">
//           <h3 className="text-lg font-semibold mb-2">13. If your claim for disability benefits is approved, your children may be eligible for benefits based on your earnings record.</h3>
//           <p className="mb-2">List below: FULL NAME OF ALL such children who are now or were in the past 12 months UNMARRIED and:</p>
//           <ul className="list-disc pl-6 mb-4">
//             <li>UNDER AGE 18</li>
//             <li>AGE 18 TO 19 AND ATTENDING ELEMENTARY OR SECONDARY SCHOOL FULL-TIME</li>
//             <li>DISABLED OR HANDICAPPED (age 18 or over and disability began before age 22)</li>
//           </ul>
//           <div className="mb-4">
//             <h2 className="text-lg font-semibold mb-2">FULL NAME OF ALL such children who are now or were in the past 12 months UNMARRIED:</h2>
//             <textarea
//               name="childrenNames"
//               value={formData.childrenNames}
//               onChange={handleChange}
//               className="w-full p-2 border rounded min-h-[80px]"
//             />
//           </div>
//         </div>

//         {/* Section 7: Work History */}
//         <div className="mb-10 pb-5 border-b border-gray-200">
//           <div className="mb-4">
//             <h2 className="text-lg font-semibold mb-2">14a. Did you have wages or self-employment income covered under Social Security in all years from 1978 through last year?</h2>
//             <label className="inline-flex items-center gap-2">
//               <input
//                 type="checkbox"
//                 name="coveredAllYears"
//                 checked={formData.coveredAllYears}
//                 onChange={(e) => setFormData({ ...formData, coveredAllYears: e.target.checked })}
//                 className="h-4 w-4"
//               />
//               Yes
//             </label>
//           </div>
//           {!formData.coveredAllYears && (
//             <div className="mb-4">
//               <h2 className="text-lg font-semibold mb-2">14b. List the years from 1978 through last year in which you did not have wages or self-employment income covered under Social Security:</h2>
//               <input
//                 type="text"
//                 name="uncoveredYears"
//                 value={formData.uncoveredYears}
//                 onChange={handleChange}
//                 className="w-full p-2 border rounded"
//               />
//             </div>
//           )}
//           <div className="mb-4">
//             <h2 className="text-lg font-semibold mb-2">15. Have you worked for any persons, companies, or Government agencies this year and last year?</h2>
//             <label className="inline-flex items-center gap-2">
//               <input
//                 type="checkbox"
//                 name="workedRecently"
//                 checked={formData.workedRecently}
//                 onChange={(e) => setFormData({ ...formData, workedRecently: e.target.checked })}
//                 className="h-4 w-4"
//               />
//               Yes
//             </label>
//           </div>
//           {formData.workedRecently && (
//             <>
//               {formData.employers.map((employer, index) => (
//                 <div key={index} className="bg-gray-50 p-4 rounded mb-4">
//                   <div className="mb-4">
//                     <h2 className="text-lg font-semibold mb-2">{index === 0 ? 'i.' : index === 1 ? 'ii.' : 'iii.'} NAME AND ADDRESS OF EMPLOYER:</h2>
//                     <textarea
//                       name={`employerNameAddress-${index}`}
//                       value={employer.nameAddress}
//                       onChange={(e) => handleArrayChange('employers', index, 'nameAddress', e.target.value)}
//                       className="w-full p-2 border rounded min-h-[80px]"
//                     />
//                   </div>
//                   <div className="mb-4">
//                     <h2 className="text-lg font-semibold mb-2">From:</h2>
//                     <div className="flex gap-2">
//                       <input
//                         type="text"
//                         name={`employerFromMonth-${index}`}
//                         value={employer.fromMonth}
//                         onChange={(e) => handleArrayChange('employers', index, 'fromMonth', e.target.value)}
//                         placeholder="Month"
//                         className="w-24 p-2 border rounded"
//                       />
//                       <input
//                         type="text"
//                         name={`employerFromYear-${index}`}
//                         value={employer.fromYear}
//                         onChange={(e) => handleArrayChange('employers', index, 'fromYear', e.target.value)}
//                         placeholder="Year"
//                         className="w-24 p-2 border rounded"
//                       />
//                     </div>
//                   </div>
//                   <div className="mb-4">
//                     <h2 className="text-lg font-semibold mb-2">To:</h2>
//                     <div className="flex gap-2">
//                       <input
//                         type="text"
//                         name={`employerToMonth-${index}`}
//                         value={employer.toMonth}
//                         onChange={(e) => handleArrayChange('employers', index, 'toMonth', e.target.value)}
//                         placeholder="Month"
//                         className="w-24 p-2 border rounded"
//                       />
//                       <input
//                         type="text"
//                         name={`employerToYear-${index}`}
//                         value={employer.toYear}
//                         onChange={(e) => handleArrayChange('employers', index, 'toYear', e.target.value)}
//                         placeholder="Year"
//                         className="w-24 p-2 border rounded"
//                       />
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </>
//           )}
//           <div className="mb-4">
//             <h2 className="text-lg font-semibold mb-2">16a. Were you self-employed this year or last year?</h2>
//             <label className="inline-flex items-center gap-2">
//               <input
//                 type="checkbox"
//                 name="selfEmployed"
//                 checked={formData.selfEmployed}
//                 onChange={(e) => setFormData({ ...formData, selfEmployed: e.target.checked })}
//                 className="h-4 w-4"
//               />
//               Yes
//             </label>
//           </div>
//           {formData.selfEmployed && (
//             <>
//               <div className="mb-4">
//                 <label className="inline-flex items-center gap-2 mr-4">
//                   <input
//                     type="radio"
//                     name="selfEmploymentYear"
//                     value="This year"
//                     checked={formData.selfEmploymentYear === 'This year'}
//                     onChange={handleChange}
//                     className="h-4 w-4"
//                   />
//                   This year
//                 </label>
//                 <label className="inline-flex items-center gap-2">
//                   <input
//                     type="radio"
//                     name="selfEmploymentYear"
//                     value="Last year"
//                     checked={formData.selfEmploymentYear === 'Last year'}
//                     onChange={handleChange}
//                     className="h-4 w-4"
//                   />
//                   Last year
//                 </label>
//               </div>
//               <div className="mb-4">
//                 <h2 className="text-lg font-semibold mb-2">Trade/business:</h2>
//                 <input
//                   type="text"
//                   name="businessName"
//                   value={formData.businessName}
//                   onChange={handleChange}
//                   className="w-full p-2 border rounded"
//                 />
//               </div>
//               <div className="mb-4">
//                 <h2 className="text-lg font-semibold mb-2">Were your net earnings from the trade or business $400 or more?</h2>
//                 <label className="inline-flex items-center gap-2">
//                   <input
//                     type="checkbox"
//                     name="earningsOver400"
//                     checked={formData.earningsOver400}
//                     onChange={(e) => setFormData({ ...formData, earningsOver400: e.target.checked })}
//                     className="h-4 w-4"
//                   />
//                   Yes
//                 </label>
//               </div>
//               <div className="mb-4">
//                 <h2 className="text-lg font-semibold mb-2">Net earnings:</h2>
//                 <input
//                   type="text"
//                   name="netEarnings"
//                   value={formData.netEarnings}
//                   onChange={handleChange}
//                   className="w-full p-2 border rounded"
//                 />
//               </div>
//               <div className="mb-4">
//                 <h2 className="text-lg font-semibold mb-2">Estimated earnings this year:</h2>
//                 <input
//                   type="text"
//                   name="estimatedEarnings"
//                   value={formData.estimatedEarnings}
//                   onChange={handleChange}
//                   className="w-full p-2 border rounded"
//                 />
//               </div>
//               <div className="mb-4">
//                 <h2 className="text-lg font-semibold mb-2">Type of business:</h2>
//                 <input
//                   type="text"
//                   name="businessType"
//                   value={formData.businessType}
//                   onChange={handleChange}
//                   className="w-full p-2 border rounded"
//                 />
//               </div>
//               <div className="mb-4">
//                 <h2 className="text-lg font-semibold mb-2">Income from business:</h2>
//                 <input
//                   type="text"
//                   name="businessIncome"
//                   value={formData.businessIncome}
//                   onChange={handleChange}
//                   className="w-full p-2 border rounded"
//                 />
//               </div>
//             </>
//           )}
//         </div>

//         {/* Section 8: Current Disability Status */}
//         <div className="mb-10 pb-5 border-b border-gray-200">
//           <div className="mb-4">
//             <h2 className="text-lg font-semibold mb-2">18a. Are you still unable to work because of your illnesses, injuries, or conditions?</h2>
//             <label className="inline-flex items-center gap-2">
//               <input
//                 type="checkbox"
//                 name="stillDisabled"
//                 checked={formData.stillDisabled}
//                 onChange={(e) => setFormData({ ...formData, stillDisabled: e.target.checked })}
//                 className="h-4 w-4"
//               />
//               Yes
//             </label>
//           </div>
//           {!formData.stillDisabled && (
//             <div className="mb-4">
//               <h2 className="text-lg font-semibold mb-2">18b. Enter the date you became able to work.</h2>
//               <div className="flex gap-2">
//                 <input
//                   type="text"
//                   name="ableToWorkMonth"
//                   value={formData.ableToWorkDate?.month || ''}
//                   onChange={(e) => handleNestedChange('ableToWorkDate', 'month', e.target.value)}
//                   placeholder="MM"
//                   maxLength="2"
//                   className="w-16 p-2 border rounded"
//                 />
//                 <input
//                   type="text"
//                   name="ableToWorkDay"
//                   value={formData.ableToWorkDate?.day || ''}
//                   onChange={(e) => handleNestedChange('ableToWorkDate', 'day', e.target.value)}
//                   placeholder="DD"
//                   maxLength="2"
//                   className="w-16 p-2 border rounded"
//                 />
//                 <input
//                   type="text"
//                   name="ableToWorkYear"
//                   value={formData.ableToWorkDate?.year || ''}
//                   onChange={(e) => handleNestedChange('ableToWorkDate', 'year', e.target.value)}
//                   placeholder="YYYY"
//                   maxLength="4"
//                   className="w-24 p-2 border rounded"
//                 />
//               </div>
//             </div>
//           )}
//           <div className="mb-4">
//             <h2 className="text-lg font-semibold mb-2">19. Are your illnesses, injuries, or conditions related to your work in any way?</h2>
//             <label className="inline-flex items-center gap-2">
//               <input
//                 type="checkbox"
//                 name="workRelated"
//                 checked={formData.workRelated}
//                 onChange={(e) => setFormData({ ...formData, workRelated: e.target.checked })}
//                 className="h-4 w-4"
//               />
//               Yes
//             </label>
//           </div>
//           <div className="mb-4">
//             <h2 className="text-lg font-semibold mb-2">20. Are you blind or do you have low vision even with glasses or contacts?</h2>
//             <label className="inline-flex items-center gap-2">
//               <input
//                 type="checkbox"
//                 name="blind"
//                 checked={formData.blind}
//                 onChange={(e) => setFormData({ ...formData, blind: e.target.checked })}
//                 className="h-4 w-4"
//               />
//               Yes
//             </label>
//           </div>
//         </div>

//         {/* Section 9: Other Benefits */}
//         <div className="mb-10 pb-5 border-b border-gray-200">
//           <div className="mb-4">
//             <h2 className="text-lg font-semibold mb-2">21a. Have you filed, or do you intend to file, for any other public disability benefits?</h2>
//             <label className="inline-flex items-center gap-2">
//               <input
//                 type="checkbox"
//                 name="otherBenefitsFiled"
//                 checked={formData.otherBenefitsFiled}
//                 onChange={(e) => setFormData({ ...formData, otherBenefitsFiled: e.target.checked })}
//                 className="h-4 w-4"
//               />
//               Yes
//             </label>
//           </div>
//           {formData.otherBenefitsFiled && (
//             <div className="mb-4">
//               <h2 className="text-lg font-semibold mb-2">21b. The other public disability benefit(s) you have filed (or intend to file) for is (Check as many as apply):</h2>
//               <div className="space-y-2">
//                 <label className="inline-flex items-center gap-2">
//                   <input
//                     type="checkbox"
//                     name="otherBenefitsTypes"
//                     value="Veterans Administration Benefits"
//                     checked={formData.otherBenefitsTypes.includes('Veterans Administration Benefits')}
//                     onChange={() => handleCheckboxArrayChange('otherBenefitsTypes', 'Veterans Administration Benefits')}
//                     className="h-4 w-4"
//                   />
//                   Veterans Administration Benefits
//                 </label>
//                 <label className="inline-flex items-center gap-2">
//                   <input
//                     type="checkbox"
//                     name="otherBenefitsTypes"
//                     value="Welfare"
//                     checked={formData.otherBenefitsTypes.includes('Welfare')}
//                     onChange={() => handleCheckboxArrayChange('otherBenefitsTypes', 'Welfare')}
//                     className="h-4 w-4"
//                   />
//                   Welfare
//                 </label>
//                 <label className="inline-flex items-center gap-2">
//                   <input
//                     type="checkbox"
//                     name="otherBenefitsTypes"
//                     value="Supplemental Security Income"
//                     checked={formData.otherBenefitsTypes.includes('Supplemental Security Income')}
//                     onChange={() => handleCheckboxArrayChange('otherBenefitsTypes', 'Supplemental Security Income')}
//                     className="h-4 w-4"
//                   />
//                   Supplemental Security Income
//                 </label>
//                 <label className="inline-flex items-center gap-2">
//                   <input
//                     type="checkbox"
//                     name="otherBenefitsTypes"
//                     value={OTHER_BENEFIT_VALUE}
//                     checked={formData.otherBenefitsTypes.includes('Other (If "Other," complete a Workers\' Compensation/Public Disability Benefit Questionnaire)')}
//                     onChange={() => handleCheckboxArrayChange('otherBenefitsTypes', 'Other (If "Other," complete a Workers\' Compensation/Public Disability Benefit Questionnaire)')}
//                     className="h-4 w-4"
//                   />
//                   Other (If "Other," complete a Workers' Compensation/Public Disability Benefit Questionnaire)
//                 </label>
//               </div>
//             </div>
//           )}
//           <div className="mb-4">
//             <h2 className="text-lg font-semibold mb-2">22a. Did you receive any money from an employer(s) on or after the date in item 8 when you became unable to work?</h2>
//             <label className="inline-flex items-center gap-2">
//               <input
//                 type="checkbox"
//                 name="receivedEmployerMoney"
//                 checked={formData.receivedEmployerMoney}
//                 onChange={(e) => setFormData({ ...formData, receivedEmployerMoney: e.target.checked })}
//                 className="h-4 w-4"
//               />
//               Yes
//             </label>
//           </div>
//           {formData.receivedEmployerMoney && (
//             <>
//               <div className="mb-4">
//                 <h2 className="text-lg font-semibold mb-2">If "Yes", give the amounts:</h2>
//                 <input
//                   type="text"
//                   name="employerAmounts"
//                   value={formData.employerAmounts}
//                   onChange={handleChange}
//                   className="w-full p-2 border rounded"
//                 />
//               </div>
//               <div className="mb-4">
//                 <h2 className="text-lg font-semibold mb-2">Explain:</h2>
//                 <textarea
//                   name="employerMoneyExplanation"
//                   value={formData.employerMoneyExplanation}
//                   onChange={handleChange}
//                   className="w-full p-2 border rounded min-h-[80px]"
//                 />
//               </div>
//             </>
//           )}
//           <div className="mb-4">
//             <h2 className="text-lg font-semibold mb-2">22b. Do you expect to receive any additional money from an employer, such as sick pay, vacation pay, other special pay?</h2>
//             <label className="inline-flex items-center gap-2">
//               <input
//                 type="checkbox"
//                 name="expectMoreMoney"
//                 checked={formData.expectMoreMoney}
//                 onChange={(e) => setFormData({ ...formData, expectMoreMoney: e.target.checked })}
//                 className="h-4 w-4"
//               />
//               Yes
//             </label>
//           </div>
//           {formData.expectMoreMoney && (
//             <>
//               <div className="mb-4">
//                 <h2 className="text-lg font-semibold mb-2">If "Yes", give the amounts:</h2>
//                 <input
//                   type="text"
//                   name="expectedAmounts"
//                   value={formData.expectedAmounts}
//                   onChange={handleChange}
//                   className="w-full p-2 border rounded"
//                 />
//               </div>
//               <div className="mb-4">
//                 <h2 className="text-lg font-semibold mb-2">Explain:</h2>
//                 <textarea
//                   name="expectedAmountsExplanation"
//                   value={formData.expectedAmountsExplanation || ''}
//                   onChange={handleChange}
//                   className="w-full p-2 border rounded min-h-[80px]"
//                 />
//               </div>
//             </>
//           )}
//           <div className="mb-4">
//             <h2 className="text-lg font-semibold mb-2">23. Do you, or did you, have a child under age 3 (your own or your spouse's) living with you in one or more calendar years when you had no earnings?</h2>
//             <label className="inline-flex items-center gap-2">
//               <input
//                 type="checkbox"
//                 name="childUnder3"
//                 checked={formData.childUnder3}
//                 onChange={(e) => setFormData({ ...formData, childUnder3: e.target.checked })}
//                 className="h-4 w-4"
//               />
//               Yes
//             </label>
//           </div>
//           <div className="mb-4">
//             <h2 className="text-lg font-semibold mb-2">24. Do you have a dependent parent who was receiving at least one-half support from you when you became unable to work?</h2>
//             <label className="inline-flex items-center gap-2">
//               <input
//                 type="checkbox"
//                 name="dependentParent"
//                 checked={formData.dependentParent}
//                 onChange={(e) => setFormData({ ...formData, dependentParent: e.target.checked })}
//                 className="h-4 w-4"
//               />
//               Yes
//             </label>
//           </div>
//           {formData.dependentParent && (
//             <div className="mb-4">
//               <h2 className="text-lg font-semibold mb-2">If "Yes," enter the parent's name and address and Social Security number, if known.</h2>
//               <textarea
//                 name="parentInfo"
//                 value={formData.parentInfo}
//                 onChange={handleChange}
//                 className="w-full p-2 border rounded min-h-[80px]"
//               />
//             </div>
//           )}
//           <div className="mb-4">
//             <h2 className="text-lg font-semibold mb-2">25. If you were unable to work before age 22 because of an illness, injury or condition, do you have a parent (including adoptive or stepparent) or grandparent who is receiving social security retirement or disability benefits or who is deceased?</h2>
//             <div className="space-y-2">
//               <label className="inline-flex items-center gap-2">
//                 <input
//                   type="checkbox"
//                   name="parentBenefits"
//                   value="Yes"
//                   checked={formData.parentBenefits.includes('Yes')}
//                   onChange={() => handleCheckboxArrayChange('parentBenefits', 'Yes')}
//                   className="h-4 w-4"
//                 />
//                 Yes
//               </label>
//               <label className="inline-flex items-center gap-2">
//                 <input
//                   type="checkbox"
//                   name="parentBenefits"
//                   value="No"
//                   checked={formData.parentBenefits.includes('No')}
//                   onChange={() => handleCheckboxArrayChange('parentBenefits', 'No')}
//                   className="h-4 w-4"
//                 />
//                 No
//               </label>
//               <label className="inline-flex items-center gap-2">
//                 <input
//                   type="checkbox"
//                   name="parentBenefits"
//                   value="Unknown"
//                   checked={formData.parentBenefits.includes('Unknown')}
//                   onChange={() => handleCheckboxArrayChange('parentBenefits', 'Unknown')}
//                   className="h-4 w-4"
//                 />
//                 Unknown
//               </label>
//             </div>
//           </div>
//           {(formData.parentBenefits.includes('Yes') || formData.parentBenefits.includes('Unknown')) && (
//             <div className="mb-4">
//               <h2 className="text-lg font-semibold mb-2">If yes, enter the name(s) and Social Security number, if known. If unknown, check "Unknown".</h2>
//               <textarea
//                 name="parentDetails"
//                 value={formData.parentDetails}
//                 onChange={handleChange}
//                 className="w-full p-2 border rounded min-h-[80px]"
//               />
//             </div>
//           )}
//         </div>

//         {/* Section 10: Remarks */}
//         <div className="mb-10 pb-5 border-b border-gray-200">
//           <h2 className="text-lg font-semibold mb-2">REMARKS (You may use this space for any explanation.</h2>
//           <textarea
//             name="remarks"
//             value={formData.remarks}
//             onChange={handleChange}
//             rows="6"
//             className="w-full p-2 border rounded min-h-[120px]"
//           />
//         </div>

//         {/* Section 11: Signature */}
//         <div className="mb-10 pb-5 border-b border-gray-200">
//           <p className="mb-4">
//             I declare under penalty of perjury that I have examined all the information on this form, and on any accompanying statements or forms, and it is true and correct to the best of my knowledge. I understand that anyone who knowingly gives a false statement about a material fact in this information, or causes someone else to do so, commits a crime and may be subject to a fine or imprisonment.
//           </p>
//           <h2 className="text-lg font-semibold mb-2">SIGNATURE OF APPLICANT</h2>
//           <div className="mb-4">
//             <h2 className="text-lg font-semibold mb-2">Signature:</h2>
//             {formData.signature ? (
//               <div className="border border-dashed border-gray-400 p-4 text-center mb-4">
//                 <img src={formData.signature} alt="Applicant Signature" className="max-w-full max-h-24" />
//               </div>
//             ) : (
//               <div className="border border-dashed border-gray-400 p-10 text-center text-gray-400 mb-4">
//                 <p>Signature will appear here</p>
//               </div>
//             )}
//           </div>
//           <div className="mb-4">
//             <h2 className="text-lg font-semibold mb-2">Date:</h2>
//             <div className="flex gap-2">
//               <input
//                 type="text"
//                 name="signatureMonth"
//                 value={formData.signatureDate.month}
//                 onChange={(e) => handleNestedChange('signatureDate', 'month', e.target.value)}
//                 placeholder="MM"
//                 maxLength="2"
//                 className="w-16 p-2 border rounded"
//               />
//               <input
//                 type="text"
//                 name="signatureDay"
//                 value={formData.signatureDate.day}
//                 onChange={(e) => handleNestedChange('signatureDate', 'day', e.target.value)}
//                 placeholder="DD"
//                 maxLength="2"
//                 className="w-16 p-2 border rounded"
//               />
//               <input
//                 type="text"
//                 name="signatureYear"
//                 value={formData.signatureDate.year}
//                 onChange={(e) => handleNestedChange('signatureDate', 'year', e.target.value)}
//                 placeholder="YYYY"
//                 maxLength="4"
//                 className="w-24 p-2 border rounded"
//               />
//             </div>
//           </div>
//           <div className="mb-4">
//             <h2 className="text-lg font-semibold mb-2">Telephone Number(s) at which you may be contacted during the day. (Include the area code)</h2>
//             <div className="flex gap-2">
//               <input
//                 type="text"
//                 name="phoneArea"
//                 value={formData.phoneNumber.area}
//                 onChange={(e) => handleNestedChange('phoneNumber', 'area', e.target.value)}
//                 placeholder="Area Code"
//                 maxLength="3"
//                 className="w-20 p-2 border rounded"
//               />
//               <input
//                 type="text"
//                 name="phoneNumber"
//                 value={formData.phoneNumber.number}
//                 onChange={(e) => handleNestedChange('phoneNumber', 'number', e.target.value)}
//                 placeholder="Phone Number"
//                 className="flex-1 p-2 border rounded"
//               />
//             </div>
//           </div>
//         </div>

//         {/* Section 12: Direct Deposit */}
//         <div className="mb-10 pb-5 border-b border-gray-200">
//           <h2 className="text-lg font-semibold mb-4">DIRECT DEPOSIT PAYMENT INFORMATION (FINANCIAL INSTITUTION)</h2>
//           <div className="mb-4">
//             <h2 className="text-lg font-semibold mb-2">Routing Transit Number:</h2>
//             <input
//               type="text"
//               name="routingNumber"
//               value={formData.routingNumber}
//               onChange={handleChange}
//               className="w-full p-2 border rounded"
//             />
//           </div>
//           <div className="mb-4">
//             <h2 className="text-lg font-semibold mb-2">Account Number:</h2>
//             <input
//               type="text"
//               name="accountNumber"
//               value={formData.accountNumber}
//               onChange={handleChange}
//               className="w-full p-2 border rounded"
//             />
//           </div>
//           <div className="mb-4">
//             <h2 className="text-lg font-semibold mb-2">Account Type:</h2>
//             <label className="inline-flex items-center gap-2 mr-4">
//               <input
//                 type="radio"
//                 name="accountType"
//                 value="Checking"
//                 checked={formData.accountType === 'Checking'}
//                 onChange={handleChange}
//                 className="h-4 w-4"
//               />
//               Checking
//             </label>
//             <label className="inline-flex items-center gap-2">
//               <input
//                 type="radio"
//                 name="accountType"
//                 value="Savings"
//                 checked={formData.accountType === 'Savings'}
//                 onChange={handleChange}
//                 className="h-4 w-4"
//               />
//               Savings
//             </label>
//           </div>
//           <div className="mb-4">
//             <label className="inline-flex items-center gap-2">
//               <input
//                 type="checkbox"
//                 name="enrollDirectExpress"
//                 checked={formData.enrollDirectExpress}
//                 onChange={(e) => setFormData({ ...formData, enrollDirectExpress: e.target.checked })}
//                 className="h-4 w-4"
//               />
//               Enroll in Direct Express
//             </label>
//           </div>
//         </div>

//         {/* Section 13: Address */}
//         <div className="mb-10 pb-5 border-b border-gray-200">
//           <h2 className="text-lg font-semibold mb-4">Applicant's Mailing Address (Number and street, Apt No., P.O. Box, or Rural Route) (Enter Residence Address in "Remarks," if different.)</h2>
//           <div className="mb-4">
//             <label className="block mb-2">Street Address:</label>
//             <input
//               type="text"
//               name="addressLine1"
//               value={formData.address.line1}
//               onChange={(e) => handleNestedChange('address', 'line1', e.target.value)}
//               className="w-full p-2 border rounded"
//             />
//           </div>
//           <div className="mb-4">
//             <label className="block mb-2">Street Address Line 2:</label>
//             <input
//               type="text"
//               name="addressLine2"
//               value={formData.address.line2}
//               onChange={(e) => handleNestedChange('address', 'line2', e.target.value)}
//               className="w-full p-2 border rounded"
//             />
//           </div>
//           <div className="mb-4">
//             <label className="block mb-2">City and State:</label>
//             <input
//               type="text"
//               name="addressCityState"
//               value={formData.address.cityState}
//               onChange={(e) => handleNestedChange('address', 'cityState', e.target.value)}
//               className="w-full p-2 border rounded"
//             />
//           </div>
//           <div className="mb-4">
//             <label className="block mb-2">ZIP Code:</label>
//             <input
//               type="text"
//               name="addressZip"
//               value={formData.address.zip}
//               onChange={(e) => handleNestedChange('address', 'zip', e.target.value)}
//               className="w-full p-2 border rounded"
//             />
//           </div>
//           <div className="mb-4">
//             <label className="block mb-2">County (if any) in which you now live:</label>
//             <input
//               type="text"
//               name="addressCounty"
//               value={formData.address.county}
//               onChange={(e) => handleNestedChange('address', 'county', e.target.value)}
//               className="w-full p-2 border rounded"
//             />
//           </div>
//         </div>

//         {/* Section 14: Witnesses */}
//         <div className="mb-10 pb-5 border-b border-gray-200">
//           <p className="mb-4">
//             Witnesses are required ONLY if this application has been signed by mark (X) above. If signed by mark (X), two witnesses to the signing who know the applicant must sign below, giving their full addresses. Also, print the applicant's name in Signature block.
//           </p>
//           <div className="mb-8">
//             <h2 className="text-lg font-semibold mb-2">1. Signature of Witness:</h2>
//             {formData.witness1Signature ? (
//               <div className="border border-dashed border-gray-400 p-4 text-center mb-4">
//                 <img src={formData.witness1Signature} alt="Witness 1 Signature" className="max-w-full max-h-24" />
//               </div>
//             ) : (
//               <div className="border border-dashed border-gray-400 p-10 text-center text-gray-400 mb-4">
//                 <p>Witness 1 Signature will appear here</p>
//               </div>
//             )}
//             <div className="mb-4">
//               <h2 className="text-lg font-semibold mb-2">Address (Number and street, City, State and ZIP Code):</h2>
//               <textarea
//                 name="witness1Address"
//                 value={formData.witness1Address}
//                 onChange={handleChange}
//                 className="w-full p-2 border rounded min-h-[80px]"
//               />
//             </div>
//           </div>
//           <div className="mb-4">
//             <h2 className="text-lg font-semibold mb-2">2. Signature of Witness:</h2>
//             {formData.witness2Signature ? (
//               <div className="border border-dashed border-gray-400 p-4 text-center mb-4">
//                 <img src={formData.witness2Signature} alt="Witness 2 Signature" className="max-w-full max-h-24" />
//               </div>
//             ) : (
//               <div className="border border-dashed border-gray-400 p-10 text-center text-gray-400 mb-4">
//                 <p>Witness 2 Signature will appear here</p>
//               </div>
//             )}
//             <div className="mb-4">
//               <h2 className="text-lg font-semibold mb-2">Address (Number and street, City, State and ZIP Code):</h2>
//               <textarea
//                 name="witness2Address"
//                 value={formData.witness2Address}
//                 onChange={handleChange}
//                 className="w-full p-2 border rounded min-h-[80px]"
//               />
//             </div>
//           </div>
//         </div>

//         {/* Submit Button */}
//         <div className="mt-10 text-center">
//           <button
//             type="submit"
//             className="bg-blue-600 text-white py-3 px-6 rounded hover:bg-blue-700 transition"
//           >
//             Submit Application
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default DisabilityForm;





import React from 'react';

const DisabilityForm = () => {
  const handleSubmit = async () => {
    try {
      const formData = new FormData();
      
      // Basic information
      formData.append("submission[153][first]", "Ammar");
      formData.append("submission[153][middle]", "Hussain");
      formData.append("submission[153][last]", "Price");
      formData.append("submission[154]", "123-23-2132");
      formData.append("submission[155]", "Yes");
      
      // Date fields
      formData.append("submission[158][month]", "08");
      formData.append("submission[158][day]", "04");
      formData.append("submission[158][year]", "2025");
      formData.append("submission[161][month]", "08");
      formData.append("submission[161][day]", "09");
      formData.append("submission[161][year]", "2025");
      
      // Checkboxes and radio buttons
      formData.append("submission[160]", "Yes");
      formData.append("submission[163]", "Yes");
      formData.append("submission[165]", "Yes");
      formData.append("submission[168]", "Yes");
      formData.append("submission[169]", "Yes");
      formData.append("submission[171]", "Yes");
      formData.append("submission[175]", "No");
      formData.append("submission[180]", "Other (Explain in Remarks)");
      formData.append("submission[210]", "No");
      formData.append("submission[212]", "Yes");
      formData.append("submission[221]", "Yes");
      formData.append("submission[223]", "No");
      formData.append("submission[226]", "No");
      formData.append("submission[228]", "No");
      formData.append("submission[229]", "Yes");
      formData.append("submission[243]", "Yes");
      formData.append("submission[243]", "Unknown");
      formData.append("submission[257]", "Enroll in Direct Express");
      formData.append("submission[280]", "No");
      
      // Text fields
      formData.append("submission[159]", "karachi");
      formData.append("submission[162]", "422");
      formData.append("submission[164]", "dsfasf");
      formData.append("submission[166]", "231-21-3232");
      formData.append("submission[167]", "cdsacdasc");
      formData.append("submission[170]", "testet");
      formData.append("submission[177]", "testest");
      formData.append("submission[179]", "Los Angeles");
      formData.append("submission[181]", "12-31-2002");
      formData.append("submission[182]", "12-31-2002");
      formData.append("submission[207]", "sdasfdasfdasf");
      formData.append("submission[211]", "dsadd");
      formData.append("submission[213]", "sdfdasfasdf");
      formData.append("submission[215]", "6345 Balboa Blvd., Bldg 2, Ste 247 Encino, CA 91316");
      formData.append("submission[217]", "fdsfdasf");
      formData.append("submission[242]", "cdssdac");
      formData.append("submission[244]", "ffsdfas");
      formData.append("submission[247]", "24: , cdssdac\n\n25: Yes, Unknown, ffsdfas\n\n22a: sdfdasf\n\n22b: sdfdasf");
      formData.append("submission[254]", "123213");
      formData.append("submission[255]", "332424");
      formData.append("submission[261]", "6345 Balboa Blvd., Bldg 2, Ste 247 Encino, CA 91316");
      formData.append("submission[263]", "nazrul islam road");
      formData.append("submission[275]", "Stuart fdsfas Price");
      formData.append("submission[276]", "123-23-2132");
      
      // Complex fields
      formData.append("submission[172][option1-3]", "I became entitled, or expect to become entitled, beginning");
      formData.append("submission[172][shorttext-9]", "sdcc");
      formData.append("submission[172][shorttext-10]", "sdsf");
      formData.append("submission[172][option1-6]", "I became eligible, or expect to become eligible, beginning");
      formData.append("submission[172][shorttext-11]", "cdsc");
      formData.append("submission[172][shorttext-12]", "wdeewd");
      
      formData.append("submission[214][shorttext-1]", "1231");
      formData.append("submission[214][shorttext-2]", "1233");
      formData.append("submission[214][shorttext-5]", "12");
      formData.append("submission[214][shorttext-4]", "123123");
      
      formData.append("submission[216][shorttext-1]", "1233");
      formData.append("submission[216][shorttext-2]", "123123");
      formData.append("submission[216][shorttext-5]", "123");
      formData.append("submission[216][shorttext-4]", "123123");
      
      formData.append("submission[218][shorttext-1]", "12");
      formData.append("submission[218][shorttext-2]", "1233");
      formData.append("submission[218][shorttext-5]", "12");
      formData.append("submission[218][shorttext-4]", "123123");
      
      formData.append("submission[222][option1-3]", "This year");
      formData.append("submission[222][shorttext-4]", "Resolve Law Group");
      formData.append("submission[222][option2-3]", "Last year");
      formData.append("submission[222][shorttext-1]", "Resolve Law Group");
      
      formData.append("submission[224][shorttext-1]", "123");
      formData.append("submission[224][shorttext-2]", "1123123");
      
      formData.append("submission[225][shorttext-1]", "asd");
      formData.append("submission[225][shorttext-2]", "$123213");
      
      // Address fields
      formData.append("submission[258][addr_line1]", "6345 Balboa Blvd., Bldg 2, Ste 247 Encino, CA 91316");
      formData.append("submission[258][addr_line2]", "nazrul islam road");
      formData.append("submission[258][city]", "Los Angeles");
      formData.append("submission[258][state]", "123213");
      formData.append("submission[258][postal]", "91316");
      
      // Phone field
      formData.append("submission[252][area]", "0311");
      formData.append("submission[252][phone]", "3259170");
      
      // Signature fields (using URLs from your example)
      formData.append("submission[250]", "https://www.jotform.com/uploads/linerlegal/252101421160436/6309883031217179816/6309883031217179816_signature_250.png");
      formData.append("submission[260]", "https://www.jotform.com/uploads/linerlegal/252101421160436/6309883031217179816/6309883031217179816_signature_260.png");
      formData.append("submission[262]", "https://www.jotform.com/uploads/linerlegal/252101421160436/6309883031217179816/6309883031217179816_signature_262.png");

      const response = await fetch(
        'https://api.jotform.com/form/252101421160436/submissions?apiKey=07c05b71d9b676d89fe92feaa1b77979',
        {
          method: 'POST',
          body: formData,
          headers: {
            'Accept': 'application/json',
          },
        }
      );

      if (response.ok) {
        const result = await response.json();
        console.log('Submission successful:', result);
        alert('Hardcoded data submitted successfully!');
      } else {
        console.error('Submission failed:', response.statusText);
        alert('Submission failed. Check console for details.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Error submitting form. Check console for details.');
    }
  };

  return (
    <div className="flex justify-center mt-8">
      <button
        onClick={handleSubmit}
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
      >
        Submit Hardcoded Data
      </button>
    </div>
  );
};

export default DisabilityForm;