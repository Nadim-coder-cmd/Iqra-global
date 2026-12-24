import {useState} from 'react';
import { Helmet } from 'react-helmet-async';
import {createPortal} from 'react-dom';
import iqra from '../images/iqra.webp'
import { COUNTRIES, COUNTRY_CITY_MAP, COUNTRY_DIAL_CODES, COUNTRY_TO_DIAL_CODE } from '../data/locations';
import '../App.css';

import {
  MDBBtn,
  MDBContainer,
  MDBCard,
  MDBCardBody,
  MDBCardImage,
  MDBRow,
  MDBCol,
  MDBInput,
  MDBRadio
}
from 'mdb-react-ui-kit';

const PARENT_AGE_LIMIT = 14;
const OTHER = "Other";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const EMPTY_FORM = {
  firstName: "",
  lastName: "",
  age: "",
  phone: "",
  phoneCode: "+1",
  customPhoneCode: "",
  customCountry: "",
  customCity: "",
  gender: "",
  country: "",
  city: "",
  course: "",
  email: "",
  parentName: "",
};

function validate(form) {
  const errors = {};
  const filled = (v) => typeof v === "string" && v.trim() !== "";
  const age = Number(form.age);

  if (!filled(form.firstName)) errors.firstName = "Student first name is required.";
  if (!filled(form.lastName)) errors.lastName = "Student last name is required.";
  if (!filled(form.age) || !Number.isInteger(age) || age < 1 || age > 119) {
    errors.age = "Please enter a valid age.";
  } else if (age < PARENT_AGE_LIMIT && !filled(form.parentName)) {
    errors.parentName = "Parent/guardian name is required for students under 14.";
  }
  if (!filled(form.phone)) errors.phone = "Phone number is required.";
  else if (form.phone.replace(/\D/g, "").length < 7) errors.phone = "Please enter a valid phone number.";
  if (!filled(form.gender)) errors.gender = "Please select a gender.";
  if (!filled(form.country)) errors.country = "Please select a country.";
  else if (form.country === OTHER && !filled(form.customCountry)) errors.customCountry = "Please enter your country.";
  if (form.country === OTHER) {
    if (!filled(form.customCity)) errors.customCity = "Please enter your city.";
  } else if (!filled(form.city)) errors.city = "Please select a city.";
  if (form.phoneCode === OTHER && !/^\+?\d{1,4}$/.test(form.customPhoneCode.trim())) {
    errors.customPhoneCode = "Enter a valid country code, e.g. +65.";
  }
  if (!filled(form.course)) errors.course = "Please select a course.";
  if (!filled(form.email)) errors.email = "Email is required.";
  else if (!EMAIL_REGEX.test(form.email.trim())) errors.email = "Please enter a valid email address.";

  return errors;
}

export function Registration() {
const [form, setForm] = useState({
  firstName: "",
  lastName: "",
  age: "",
  phone: "",
  phoneCode: "+1",
  customPhoneCode: "",
  customCountry: "",
  customCity: "",
  gender: "",
  country: "",
  city: "",
  course: "",
  email: "",
  parentName: "",
});
const [errors, setErrors] = useState({});
const [submitting, setSubmitting] = useState(false);
const [showSuccess, setShowSuccess] = useState(false);

  const ageNumber = Number(form.age);
  const showParentField = form.age !== "" && ageNumber > 0 && ageNumber < PARENT_AGE_LIMIT;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: undefined });
  };

  const handleCountryChange = (e) => {
    setForm({ ...form, country: e.target.value, city: "", phoneCode: e.target.value === OTHER ? OTHER : (COUNTRY_TO_DIAL_CODE[e.target.value] || form.phoneCode), customCountry: "", customCity: "" });
    setErrors({ ...errors, country: undefined, city: undefined, customCountry: undefined, customCity: undefined });
  };

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setErrors({});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const found = validate(form);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      return;
    }

    const customCode = form.customPhoneCode.trim();
    const dialCode = form.phoneCode === OTHER
      ? (customCode.startsWith("+") ? customCode : `+${customCode}`)
      : form.phoneCode;

    setSubmitting(true);
    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL || ""}/send-email`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          country: form.country === OTHER ? form.customCountry.trim() : form.country,
          city: form.country === OTHER ? form.customCity.trim() : form.city,
          phone: `${dialCode} ${form.phone.trim()}`,
          parentName: showParentField ? form.parentName : "",
        }),
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setErrors({
          ...(data.errors || {}),
          form: data.errors ? undefined : (data.message || "Something went wrong. Please try again."),
        });
        return;
      }

      setErrors({});
      setShowSuccess(true);
    } catch (err) {
      setErrors({ form: "Could not reach the server. Please check your connection and try again." });
    } finally {
      setSubmitting(false);
    }
  };

  const FieldError = ({ name }) =>
    errors[name] ? <div className="text-danger small mb-3" role="alert">{errors[name]}</div> : null;


  return (
    <MDBContainer fluid className='registration-page'>
      <Helmet>
        <title>Register for a Course – Iqra Foundation</title>
        <meta name="description" content="Enrol in Iqra Foundation's online Islamic courses — Maktab, Arabic, or Fiqh. Complete the registration form to secure your spot in a live online class." />
        <meta property="og:title" content="Register – Iqra Foundation" />
        <meta property="og:description" content="Enrol in Maktab, Arabic, or Fiqh online courses. Complete the registration form to get started." />
        <meta property="og:image" content="https://iqra-global.com/iqra-og.webp" />
        <meta property="og:url" content="https://iqra-global.com/registration" />
      </Helmet>

      <MDBRow className='d-flex justify-content-center align-items-center h-100'>
        <form onSubmit={handleSubmit} noValidate>
          <MDBCol>

          <MDBCard className='my-4 registration-card'>

            <MDBRow className='g-0'>

              <MDBCol md='6' className="d-none d-md-block">
                <MDBCardImage src={iqra} alt="Sample photo" className="rounded-start" fluid/>
              </MDBCol>

              <MDBCol md='6'>

                <MDBCardBody className='text-black d-flex flex-column justify-content-center'>
                  <span className="hero-eyebrow registration-eyebrow">✦ Join Us ✦</span>
                  <h3 className="mb-5 text-uppercase fw-bold registration-heading">Student registration form</h3>

                  <MDBRow>

                    <MDBCol md='6'>
                      <MDBInput wrapperClass='mb-4' label='Student First Name' size='lg' id='form1' name='firstName' type='text' value={form.firstName} onChange={handleChange}/>
                      <FieldError name="firstName" />
                    </MDBCol>

                    <MDBCol md='6'>
                      <MDBInput wrapperClass='mb-4' label='Student Last Name' size='lg' id='form2' name='lastName' type='text' value={form.lastName} onChange={handleChange}/>
                      <FieldError name="lastName" />
                    </MDBCol>

                  </MDBRow>

                  <MDBRow>

                    <MDBCol md='6'>
                      <MDBInput wrapperClass='mb-4' label='Age' size='lg' id='form3' name='age' type='number' min='1' max='119' value={form.age} onChange={handleChange}/>
                      <FieldError name="age" />
                    </MDBCol>

                    <MDBCol md='6'>
                      <div className="d-flex mb-4 gap-2">
                        <select className="form-select" style={{ maxWidth: 110 }} aria-label="Country code" name="phoneCode" value={form.phoneCode} onChange={handleChange}>
                          {COUNTRY_DIAL_CODES.map((c) => (
                            <option key={c.code} value={c.code}>{c.label}</option>
                          ))}
                          <option value={OTHER}>Other</option>
                        </select>
                        {form.phoneCode === OTHER && (
                          <input type="text" className="form-control manual-input" style={{ maxWidth: 90 }} placeholder="+code" aria-label="Enter country code" name="customPhoneCode" value={form.customPhoneCode} onChange={handleChange} maxLength={5} />
                        )}
                        <MDBInput wrapperClass='flex-grow-1' label='Phone Number' size='lg' id='form7' name='phone' type='tel' value={form.phone} onChange={handleChange}/>
                      </div>
                      <FieldError name="customPhoneCode" />
                      <FieldError name="phone" />
                    </MDBCol>

                  </MDBRow>

                  {showParentField && (
                    <>
                      <MDBInput wrapperClass='mb-4' label='Parent/Guardian Name' size='lg' id='formParent' name='parentName' type='text' value={form.parentName} onChange={handleChange}/>
                      <FieldError name="parentName" />
                    </>
                  )}

                  <div className='d-md-flex ustify-content-start align-items-center mb-4'>
                    <h6 className="fw-bold mb-0 me-4">Gender: </h6>
                    <MDBRadio name='gender' id='inlineRadio1' value='Female' label='Female' inline checked={form.gender === 'Female'} onChange={handleChange} />
                    <MDBRadio name='gender' id='inlineRadio2' value='Male' label='Male' inline checked={form.gender === 'Male'} onChange={handleChange} />
                  </div>
                  <FieldError name="gender" />

                  <MDBRow>

                    <MDBCol md='6'>
                      <div className="form-outline mb-4">
                        <label className="form-label" htmlFor="countrySelect">Country</label>
                        <select className="form-select" id="countrySelect" name="country" value={form.country} onChange={handleCountryChange}>
                          <option value="">Choose...</option>
                          {COUNTRIES.map((country) => (
                            <option key={country} value={country}>{country}</option>
                          ))}
                        </select>
                        {form.country === OTHER && (
                          <input type="text" className="form-control manual-input mt-2" placeholder="Enter your country" autoFocus aria-label="Country (manual entry)" name="customCountry" value={form.customCountry} onChange={handleChange} />
                        )}
                        <FieldError name="country" />
                        <FieldError name="customCountry" />
                      </div>
                    </MDBCol>

                    <MDBCol md='6'>
                      <div className="form-outline mb-4">
                        <label className="form-label" htmlFor="citySelect">City</label>
                        {form.country === OTHER ? (
                          <input type="text" className="form-control manual-input" id="citySelect" placeholder="Enter your city" name="customCity" value={form.customCity} onChange={handleChange} />
                        ) : (
                          <select className="form-select" id="citySelect" name="city" value={form.city} onChange={handleChange} disabled={!form.country}>
                            <option value="">{form.country ? "Choose..." : "Select a country first"}</option>
                            {(COUNTRY_CITY_MAP[form.country] || []).map((city) => (
                              <option key={city} value={city}>{city}</option>
                            ))}
                          </select>
                        )}
                        <FieldError name="city" />
                        <FieldError name="customCity" />
                      </div>
                    </MDBCol>

                  </MDBRow>

                  <MDBRow>

                   <div className="form-outline mb-4">
                    <label className="form-label" htmlFor="courseSelect">Select Course</label>
                    <select className="form-select" id="courseSelect" name="course" value={form.course} onChange={handleChange}>
                    <option value="">Choose...</option>
                    <option value="Arabic I">Arabic I</option>
                    <option value="Arabic II">Arabic II</option>
                    <option value="Fiqh I">Fiqh I</option>
                    <option value="Fiqh II">Fiqh II</option>
                    <option value="Maktab Online">Maktab Online</option>
                </select>
                <FieldError name="course" />
                </div>

                  </MDBRow>

                  <MDBInput wrapperClass='mb-4' label='Email ID' size='lg' id='form6' name='email' type='email' value={form.email} onChange={handleChange}/>
                  <FieldError name="email" />
                  {errors.form && <div className="text-danger mb-3" role="alert">{errors.form}</div>}

                  <div className="d-flex justify-content-end pt-3">
                    <MDBBtn type='button' color='light' size='lg' className='registration-reset-btn' onClick={resetForm}>Reset all</MDBBtn>
                    <MDBBtn type='submit' className='ms-2 registration-submit-btn' size='lg' disabled={submitting}>{submitting ? 'Submitting...' : 'Submit form'}</MDBBtn>
                  </div>

                </MDBCardBody>

              </MDBCol>
            </MDBRow>

          </MDBCard>

        </MDBCol>
        </form>

      </MDBRow>

      {showSuccess && createPortal(
        <div className="success-overlay" onClick={() => setShowSuccess(false)}>
          <div className="success-card" onClick={(e) => e.stopPropagation()}>
            <span className="confetti confetti-1">🎉</span>
            <span className="confetti confetti-2">✨</span>
            <span className="confetti confetti-3">🎊</span>
            <span className="confetti confetti-4">⭐</span>
            <span className="confetti confetti-5">🎉</span>
            <div className="success-icon">
              <svg viewBox="0 0 24 24" width="36" height="36" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 13l4 4L19 7" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h2 className="success-title">Jazakumullah for signing up!</h2>
            <p className="success-text">
              We are excited to have you onboard. We will follow up with more details shortly.
            </p>
            <button className="register-btn success-close-btn" onClick={() => setShowSuccess(false)}>
              Awesome, thanks!
            </button>
          </div>
        </div>,
        document.body
      )}

    </MDBContainer>
  );
}

