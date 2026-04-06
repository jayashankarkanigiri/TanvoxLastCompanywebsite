import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import '../index.css';

const Apply = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formStatus, setFormStatus] = useState("idle");

  // --- FORM STATE ---
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    linkedin: '',
    portfolio: '',
    passedOutYear: '',
    experienceType: '',
    resume: '',
    coverLetter: ''
  });

  const [errors, setErrors] = useState({});

  // --- VALIDATION HANDLER ---
  const handleChange = (e) => {
    const { name, value } = e.target;
    let finalValue = value;

    // Typing restriction: Full Name (Alphabets and spaces only)
    if (name === 'fullName') {
      finalValue = value.replace(/[^A-Za-z\s]/g, '');
    }

    // Typing restriction: Mobile (Starts with 6-9, digits only, max 10)
    if (name === 'phone') {
      const digitsOnly = value.replace(/\D/g, '');
      if (digitsOnly.length > 0 && !/^[6-9]/.test(digitsOnly)) {
        finalValue = '';
      } else {
        finalValue = digitsOnly.slice(0, 10);
      }
    }

    // Typing restriction: Year (4 digits max)
    if (name === 'passedOutYear') {
      finalValue = value.replace(/\D/g, '').slice(0, 4);
    }

    setFormData(prev => ({ ...prev, [name]: finalValue }));

    // Clear error on change
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    let errorMsg = '';

    // --- NAME VALIDATION ---
    if (name === 'fullName') {
      if (value.trim().length > 0 && value.trim().length < 3) {
        errorMsg = "Name must be at least 3 characters";
      } else if (value.trim().length > 30) {
        errorMsg = "Name cannot exceed 30 characters";
      }
    }

    // --- EMAIL VALIDATION ---
    if (name === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (value.length > 0) {
        if (!value.includes('@')) {
          errorMsg = "Missing '@'";
        } else if (/\s/.test(value)) {
          errorMsg = "Invalid email: No spaces allowed";
        } else if (/\.\./.test(value)) {
          errorMsg = "Invalid email format";
        } else if (!emailRegex.test(value)) {
          errorMsg = "Invalid email address";
        }
      }
    }

    // --- MOBILE & YEAR VALIDATION ---
    if (name === 'phone' && value.length > 0 && value.length !== 10) {
      errorMsg = "Must be exactly 10 digits";
    }

    if (name === 'passedOutYear' && value.length > 0 && value.length < 4) {
      errorMsg = "Invalid year format (YYYY)";
    }

    setErrors(prev => ({ ...prev, [name]: errorMsg }));
  };

  // Format the job title based on the URL parameter
  const jobTitle = id && id !== 'general'
    ? id.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
    : 'General Application';

  useEffect(() => {
    gsap.fromTo(".apply-hero",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
    );
    gsap.fromTo(".apply-form-box",
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, delay: 0.2, ease: "power3.out" }
    );
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, []);

  const handleApplicationSubmit = async (e) => {
    e.preventDefault();

    // Final Validation Check
    const hasErrors = Object.values(errors).some(msg => msg !== '');
    const requiredFields = ['fullName', 'email', 'phone', 'passedOutYear', 'experienceType', 'resume'];
    const isFormIncomplete = requiredFields.some(field => !formData[field]);

    if (hasErrors || isFormIncomplete) {
      alert("Please ensure all required fields are filled correctly.");
      return;
    }

    setFormStatus("submitting");

    const submissionData = {
      ...formData,
      jobTitle: jobTitle
    };

    try {
      const res = await fetch(
        "https://script.google.com/macros/s/AKfycbxVQScRto59V-1dYbyc_cAVeSnoLs8jj3DQ462mCsZLfwQ8LExg74tMmXU-U3FIzjY/exec",
        {
          method: "POST",
          body: JSON.stringify(submissionData),
        }
      );

      const text = await res.text();
      console.log("Response:", text);

      setFormStatus("success");
    } catch (error) {
      console.error(error);
      alert("Error submitting form");
      setFormStatus("idle");
    }
  };


  useEffect(() => {
  if (formStatus === "success") {
    const timer = setTimeout(() => {
      // setFormStatus("idle");

      // Reset form
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        linkedin: '',
        portfolio: '',
        passedOutYear: '',
        experienceType: '',
        resume: '',
        coverLetter: ''
      });

      setErrors({});
      setFormStatus("idle");
          navigate('/careers');

    }, 5000);

    return () => clearTimeout(timer);
  }
}, [formStatus, navigate]);
  


return (
    <div className="min-h-screen bg-[#f8fafc] pt-24 pb-16 relative overflow-hidden text-gray-900">

      {/* Subtle Background Elements */}
      <div className="absolute top-0 left-0 w-full h-[400px] bg-gradient-to-b from-blue-900/10 to-transparent z-0"></div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">

        {/* Back Button */}
        <button onClick={() => navigate('/careers')} className="mt-10 mb-8 flex items-center gap-2 text-gray-600 hover:text-blue-400 font-bold transition-colors group z-20 relative">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-200 group-hover:scale-110 transition-transform">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
          </div>
          Back to Careers
        </button>

        <div className="flex flex-col gap-6 items-center max-w-4xl mx-auto">

          {/* Top Info Panel */}
          <div className="w-full apply-hero space-y-8 text-center bg-white p-8 md:p-12 rounded-[40px] shadow-[0_10px_30px_rgba(0,0,0,0.1)] border border-gray-100 relative">
            <div>
              <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-4 text-gray-900 leading-[1] pb-2">Join Our <br /><span className="text-gradient">Team</span></h1>
              <p className="text-xl text-gray-600 font-medium tracking-tight mb-6">You are applying for:</p>
              <div className="inline-block bg-[#f8fafc] shadow-inner border border-gray-200 px-6 py-4 rounded-3xl mb-8 group transition-colors">
                <span className="text-blue-600 font-black text-2xl">{jobTitle}</span>
              </div>
            </div>

            <div className="w-full text-left">
              <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-8 rounded-[32px] text-white shadow-[0_20px_40px_rgba(79,70,229,0.3)] relative overflow-hidden">
                <div className="absolute inset-0 bg-white/10 opacity-30"></div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-6 tracking-tight text-center md:text-left">Why Tanvox?</h3>
                  <ul className="flex flex-col md:flex-row gap-5 md:gap-8 justify-center md:justify-start">
                    <li className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center shrink-0 shadow-sm backdrop-blur-sm">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path></svg>
                      </div>
                      <span className="font-semibold tracking-wide">Accelerated Growth</span>
                    </li>
                    <li className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center shrink-0 shadow-sm backdrop-blur-sm">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
                      </div>
                      <span className="font-semibold tracking-wide">Remote-First Culture</span>
                    </li>
                    <li className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center shrink-0 shadow-sm backdrop-blur-sm">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                      </div>
                      <span className="font-semibold tracking-wide">Health Benefits</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>


          {/* Bottom Form Box */}
          <div className="w-full apply-form-box bg-white rounded-[40px] shadow-[0_20px_60px_rgba(0,0,0,0.3)] overflow-hidden border border-gray-100 p-6 md:p-8 lg:p-10 transition-all duration-700">


            {formStatus === 'success' ? (
              // <div className="p-8 md:p-12 text-center flex flex-col items-center justify-center min-h-[400px] border border-gray-100">
              //   {/* <div className="w-full  text-blue-600 p-6 rounded-2xl text-center shadow-xl mb-8"> */}
              //     <span className=" text-blue-600 font-black text-2xl tracking-widest uppercase block">Successfully Submitted</span>
                
              // </div>


                 <div className="mt-6 w-fit mx-auto bg-white border border-gray-200 px-8 py-4 rounded-xl shadow-md text-center">
      <p className="text-green-600 font-semibold text-lg">
         Your application has been successfully submitted
      </p>
    </div>
            ) : (
              <form onSubmit={handleApplicationSubmit} className="space-y-5 text-left relative">
                <h3 className="text-2xl font-black text-gray-900 mb-6 tracking-tight border-b border-gray-100 pb-4">Personal Information</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2 text-left">
                    <label className="text-xs md:text-[14px] font-black uppercase tracking-wide text-black ml-4">Full Name <span className="text-blue-500">*</span></label>
                    <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} onBlur={handleBlur} placeholder="" required className={`w-full px-6 py-4 bg-gray-50 border ${errors.fullName ? 'border-red-500' : 'border-gray-400'} rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none font-medium text-gray-900`} />
                    {errors.fullName && <span className="text-red-500 text-xs font-bold">{errors.fullName}</span>}
                  </div>
                  <div className="space-y-2 text-left">
                    <label className="text-xs md:text-[14px] font-black uppercase tracking-wide text-black ml-4">Email Address <span className="text-blue-500">*</span></label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} onBlur={handleBlur} placeholder="" required className={`w-full px-6 py-4 bg-gray-50 border ${errors.email ? 'border-red-500' : 'border-gray-400'} rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none font-medium text-gray-900`} />
                    {errors.email && <span className="text-red-500 text-xs font-bold">{errors.email}</span>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2 text-left">
                    <label className="text-xs md:text-[14px] font-black uppercase tracking-wide text-black ml-4">Mobile Number <span className="text-blue-500">*</span></label>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} onBlur={handleBlur} placeholder="" required className={`w-full px-6 py-4 bg-gray-50 border ${errors.phone ? 'border-red-500' : 'border-gray-400'} rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none font-medium text-gray-900`} />
                    {errors.phone && <span className="text-red-500 text-xs font-bold">{errors.phone}</span>}
                  </div>
                  <div className="space-y-2 text-left">
                    <label className="text-xs md:text-[14px] font-black uppercase tracking-wide text-black ml-4">LinkedIn Profile URL</label>
                    <input type="url" name="linkedin" value={formData.linkedin} onChange={handleChange} placeholder="" className="w-full px-6 py-4 bg-gray-50 border border-gray-400 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none font-medium text-gray-900" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                  <div className="space-y-2 text-left">
                    <label className="text-xs md:text-[14px] font-black uppercase tracking-wide text-black ml-4">Portfolio Link (Optional)</label>
                    <input type="url" name="portfolio" value={formData.portfolio} onChange={handleChange} placeholder="" className="w-full px-6 py-4 bg-gray-50 border border-gray-400 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none font-medium text-gray-900" />
                  </div>
                  <div className="space-y-2 text-left">
                    <label className="text-xs md:text-[14px] font-black uppercase tracking-wide text-black ml-4">Passed Out Year <span className="text-blue-500">*</span></label>
                    <input type="text" name="passedOutYear" value={formData.passedOutYear} onChange={handleChange} onBlur={handleBlur} placeholder="" required className={`w-full px-6 py-4 bg-gray-50 border ${errors.passedOutYear ? 'border-red-500' : 'border-gray-400'} rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none font-medium text-gray-900`} />
                    {errors.passedOutYear && <span className="text-red-500 text-xs font-bold">{errors.passedOutYear}</span>}
                  </div>
                </div>

                <div className="space-y-2 text-left pt-2 pb-2 border-b border-gray-100">
                  <label className="text-xs md:text-[14px] font-black uppercase tracking-wide text-black block mb-3 ml-4">Experience Level <span className="text-blue-500">*</span></label>
                  <div className="flex items-center gap-8">
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <input type="radio" name="experienceType" value="Fresher" checked={formData.experienceType === 'Fresher'} onChange={handleChange} required className="w-5 h-5 text-blue-500 bg-white border-gray-200 focus:ring-blue-500/50" />
                      <span className="text-gray-700 font-bold group-hover:text-blue-400 transition-colors">Fresher</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <input type="radio" name="experienceType" value="Experienced" checked={formData.experienceType === 'Experienced'} onChange={handleChange} required className="w-5 h-5 text-blue-500 bg-white border-gray-200 focus:ring-blue-500/50" />
                      <span className="text-gray-700 font-bold group-hover:text-blue-400 transition-colors">Experienced</span>
                    </label>
                  </div>
                </div>

                <div className="space-y-2 text-left pt-4">
                  <label className="text-xs md:text-[14px] font-black uppercase tracking-wide text-black ml-4">Resume/CV Drive Link <span className="text-blue-500">*</span></label>
                  <input type="url" name="resume" value={formData.resume} onChange={handleChange} placeholder="" required className="w-full px-6 py-4 bg-gray-50 border border-gray-400 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none font-medium text-gray-900" />
                </div>

                <div className="space-y-2 text-left pt-4 border-b border-gray-100 pb-4">
                  <label className="text-xs md:text-[14px] font-black uppercase tracking-wide text-black ml-4">Cover Letter Drive Link (Optional)</label>
                  <input type="url" name="coverLetter" value={formData.coverLetter} onChange={handleChange} placeholder="" className="w-full px-6 py-4 bg-gray-50 border border-gray-400 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none font-medium text-gray-900" />
                </div>

                {/* <div className="pt-4 flex flex-col items-center">
                  <button
                    type="submit"
                    disabled={formStatus === "submitting"}
                    // className="w-full py-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-black text-xl rounded-2xl hover:shadow-[0_20px_40px_rgba(79,70,229,0.3)] transition-all flex items-center justify-center gap-3 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
                        className="w-fit mx-auto px-12 py-4 text-white font-bold text-lg rounded-2xl transition-all flex items-center justify-center gap-2 active:scale-95 disabled:opacity-70"

                  > */}
                    {/* {formStatus === "submitting" ? (
                      <>
                        <svg className="animate-spin h-6 w-6 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Transmitting...
                      </>
                    ) : (
                      <>
                        Submit Application
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                      </>
                    )} */}

<div className="pt-4 flex flex-col items-center">

  <button
    type="submit"
    disabled={formStatus === "submitting"}
    // className="w-fit mx-auto px-12 py-4 text-blue font-bold text-lg rounded-2xl transition-all flex items-center justify-center gap-2 active:scale-95 disabled:opacity-70"
  className="w-full py-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-black text-xl rounded-2xl hover:shadow-[0_20px_40px_rgba(79,70,229,0.3)] transition-all flex items-center justify-center gap-3 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"

  >
    {formStatus === "submitting" ? "Submitting..." : "Submit Application"}

    {/* ✅ Arrow icon */}
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="5" y1="12" x2="19" y2="12"></line>
      <polyline points="12 5 19 12 12 19"></polyline>
    </svg>
  </button>

  {/* ✅ Success Message (White Card) */}
  {formStatus === "success" && (
    <div className="mt-6 w-fit mx-auto bg-white border border-gray-200 px-8 py-4 rounded-xl shadow-md text-center">
      <p className="text-green-600 font-semibold text-lg">
        ✅ Your application has been successfully submitted
      </p>
    </div>
  )}

</div>


                  {/* </button> */}
                {/* </div> */}
              </form>
            )}
          </div>
        </div>
      </div>

    </div>
  );
};

export default Apply;


