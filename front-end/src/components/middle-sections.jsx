import { FaCheckCircle, FaBookOpen, FaMicrophoneAlt, FaBrain, FaLanguage, FaHeart,FaCalendarAlt,FaClock,FaMoneyBillWave,FaPray, FaUssunnah, FaVideo, FaPlayCircle, FaUsers, FaClipboardCheck } from 'react-icons/fa';
import { SiZoom } from 'react-icons/si';

// import '../App.css';

import img1 from '../images/maktab_poster.jpg';
import img2 from '../images/arabic_books.webp';
import img2b from '../images/tasheel_un_nahw.jpg';
import img3 from '../images/hidaya-tun-nahw.jpeg';
import img4 from '../images/ascent_to_felicity.jpg'
import img5 from '../images/qudoori.jpeg'

import {useState} from 'react'
import { useNavigate } from 'react-router-dom';
// import bimg01 from '../images/background_01.jpg' ;


export  function Middle01(){
const navigate=useNavigate();
return(
        <div className="content-row maktab-content-row">
            {/* Left Column */}
            <div className="info-section">
                <h4 className="middle-section">
                    Open to boys/men of all ages. <br /> Girls only 10 and under
                </h4>
                <h4 style={{ marginTop: 30 }}>What you will learn</h4>
                <ul className="learning-list">
                    <li><FaCheckCircle className="check-icon" /> Arabic letters <FaLanguage className="topic-icon" /></li>
                    <li><FaCheckCircle className="check-icon" /> Fluent recitation <FaMicrophoneAlt className="topic-icon" /></li>
                    <li><FaCheckCircle className="check-icon" /> Surah/Dua memorization <FaBookOpen className="topic-icon" /></li>
                    <li><FaCheckCircle className="check-icon" /> Tajweed <FaBrain className="topic-icon" /></li>
                    <li><FaCheckCircle className="check-icon" /> Akhlak/Seerah <FaHeart className="topic-icon" /></li>
                    <li><FaCheckCircle className="check-icon" /> Live Zoom sessions <SiZoom className="topic-icon" /></li>
                </ul>
            </div>

            {/* Middle Column - Program Details */}
            <div className="program-details-card">
                <h3 className="program-heading">Program Details</h3>
                <div className="program-field">
                    <FaCalendarAlt className="program-icon" />
                    <span className="label">Start Date:</span>
                    <span className="value">February 2027</span>
                </div>
                <div className="program-field">
                    <FaClipboardCheck className="program-icon" />
                    <span className="label">Registrations:</span>
                    <span className="value">Open</span>
                </div>
                <div className="program-field">
                    <FaClock className="program-icon" />
                    <span className="label">Timings:</span>
                    <span className="value">Mon–Fri, 5:00–7:00 PM</span>
                </div>
                <div className="program-field">
                    <FaMoneyBillWave className="program-icon" />
                    <span className="label">Fees:</span>
                    <span className="value">$40/month</span>
                </div>
                <div className="register-btn-group">
                  <button className="register-btn" onClick={() => navigate('/registration')}>Register Now</button>
                  <span className="pay-later-text">Pay at the end of 1st month</span>
                </div>
                <button className="register-btn" style={{ marginLeft: 10 }} onClick={() => navigate('/maktab-online')}>Learn More</button>
            </div>

            {/* Right Column - Image */}
            <div className="image-section">
                <img className="middle-section" src={img1} alt="Program visual" onClick={() => navigate('/maktab-online')} />
            </div>
        </div>
    );

}

export  function Middle02(){
const navigate=useNavigate();
return(
    <div className="program-stack">
       <div className="program-headers">
        <h2 className="program-title">Arabic I - Beginners</h2>

         <h2 className="program-title">Arabic II - Intermediate</h2>
        </div>


        <div className="content-row program-row-top">
                {/* Right Column */}


                <div className="image-section overlap-images">
                    <img className="middle-section" src={img2} alt="Arabic books" onClick={() => navigate('/arabic-1')} />
                    <img className="middle-section overlap-second" src={img2b} alt="Tasheel al-Nahw book cover" onClick={() => navigate('/arabic-1')} />
                </div>

                <div className="program-details-card">
                <h3 className="program-heading">Program Details</h3>
                <div className="program-field">
                    <FaCalendarAlt className="program-icon" />
                    <span className="label">Start Date:</span>
                    <span className="value">February 2027</span>
                </div>
                <div className="program-field">
                    <FaClipboardCheck className="program-icon" />
                    <span className="label">Registrations:</span>
                    <span className="value">Open</span>
                </div>
                <div className="program-field">
                    <FaClock className="program-icon" />
                    <span className="label">Timings:</span>
                    <span className="value">Mon 7:00-8:00 PM</span>
                </div>
                   <div className="program-field">
                    <FaClock className="program-icon" />
                    <span className="label">Duration:</span>
                    <span className="value">1-2 years (subject to material coverage)</span>
                </div>
                <div className="program-field">
                    <FaUsers className="program-icon" />
                    <span className="label">Eligibility:</span>
                    <span className="value">No age/gender restriction</span>
                </div>
                <div className="program-field">
                    <FaMoneyBillWave className="program-icon" />
                    <span className="label">Fees:</span>
                    <span className="value">$40/month</span>
                </div>
                <div className="program-field">
                    <FaVideo className="program-icon" />
                    <span className="label">Sessions/Lectures:</span>
                    <span className="value">Recorded</span>
                </div>
                <div className="program-field">
                    <FaPlayCircle className="program-icon" />
                    <span className="label">Recorded Lectures:</span>
                    <span className="value">Access provided</span>
                </div>
                <button className="register-btn" onClick={() => navigate('/arabic-1')}>Learn More</button>
            </div>

                <div className="image-section">
                    <img className="middle-section" src={img3} alt="Hidayat al-Nahw book cover" onClick={() => navigate('/arabic-2')} />
                </div>

                <div className="program-details-card">
                <h3 className="program-heading">Program Details</h3>
                <div className="program-field">
                    <FaCalendarAlt className="program-icon" />
                    <span className="label">Start Date:</span>
                    <span className="value">February 2027</span>
                </div>
                <div className="program-field">
                    <FaClipboardCheck className="program-icon" />
                    <span className="label">Registrations:</span>
                    <span className="value">Open</span>
                </div>
                <div className="program-field">
                    <FaClock className="program-icon" />
                    <span className="label">Timings:</span>
                    <span className="value">Tue 7:00-8:00 PM</span>
                </div>
                   <div className="program-field">
                    <FaClock className="program-icon" />
                    <span className="label">Duration:</span>
                    <span className="value">1-2 years (subject to material coverage)</span>
                </div>
                <div className="program-field">
                    <FaUsers className="program-icon" />
                    <span className="label">Eligibility:</span>
                    <span className="value">No age/gender restriction</span>
                </div>
                <div className="program-field">
                    <FaMoneyBillWave className="program-icon" />
                    <span className="label">Fees:</span>
                    <span className="value">$50/month</span>
                </div>
                <div className="program-field">
                    <FaVideo className="program-icon" />
                    <span className="label">Sessions/Lectures:</span>
                    <span className="value">Recorded</span>
                </div>
                <div className="program-field">
                    <FaPlayCircle className="program-icon" />
                    <span className="label">Recorded Lectures:</span>
                    <span className="value">Access provided</span>
                </div>
                <button className="register-btn" onClick={() => navigate('/arabic-2')}>Learn More</button>
            </div>
        </div>

                <div className="content-row program-row-bottom">
                {/* Left Column-Arabic I */}
                <div className="info-section">


                    <h4 style={{ marginTop: 30 }}>What you will learn</h4>
                    <ul className="learning-list">
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Arabic Vocabulary <FaLanguage className="topic-icon" />
                        </li>
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Sentence Structure <FaBrain className="topic-icon" />
                        </li>
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Key Terminologies <FaBookOpen className="topic-icon" />
                        </li>
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Grammar rules <FaBrain className="topic-icon" />
                        </li>
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Love for Arabic language
                             <FaHeart className="topic-icon" />
                        </li>
                         <li>
                            <FaCheckCircle className="check-icon" />
                            Live/interactive Zoom sessions <SiZoom className="topic-icon" />
                        </li>
                    </ul>
                </div>

                  {/* Right Column-Arabic II */}
                <div className="info-section">


                    <h4 style={{ marginTop: 30 }}>What you will learn</h4>
                    <ul className="learning-list">
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Advanced Arabic Vocabulary <FaLanguage className="topic-icon" />
                        </li>
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Sentence Structure <FaBrain className="topic-icon" />
                        </li>
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Key Terminologies <FaBookOpen className="topic-icon" />
                        </li>
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Grammar rules <FaBrain className="topic-icon" />
                        </li>
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Live/interactive Zoom sessions <SiZoom className="topic-icon" />
                        </li>
                    </ul>
                </div>

            </div>
</div>


);

}

export  function Middle03(){
const [isOpen, setIsOpen] = useState(false);
const [isOpen2, setIsOpen2] = useState(false);
const navigate=useNavigate();
return(
    <div className="program-stack">
       <div className="fiqh-headers">
        <h2 className="program-title">Fiqh I - Beginners
            
        </h2>

         <h2 className="program-title">Fiqh II - Intermediate</h2>
        </div>
    
        
        <div className="content-row program-row-top">
                {/* Right Column */}
                
                
                <div className="image-section">
                    <img className="middle-section" src={img4} alt="Ascent to Felicity book cover" onClick={() => navigate('/fiqh-1')} />
                </div>

                 <div className="program-details-card">
                <h3 className="program-heading">Program Details</h3>
                <div className="program-field">
                    <FaCalendarAlt className="program-icon" />
                    <span className="label">Start Date:</span>
                    <span className="value">February 2027</span>
                </div>
                <div className="program-field">
                    <FaClipboardCheck className="program-icon" />
                    <span className="label">Registrations:</span>
                    <span className="value">Open</span>
                </div>
                <div className="program-field">
                    <FaClock className="program-icon" />
                    <span className="label">Timings:</span>
                    <span className="value">Wed 7:00-8:00 PM</span>
                </div>
                 <div className="program-field">
                    <FaClock className="program-icon" />
                    <span className="label">Duration:</span>
                    <span className="value">1-2 years (subject to material coverage)</span>
                </div>
                <div className="program-field">
                    <FaUsers className="program-icon" />
                    <span className="label">Eligibility:</span>
                    <span className="value">No age/gender restriction</span>
                </div>
                <div className="program-field">
                    <FaMoneyBillWave className="program-icon" />
                    <span className="label">Fees:</span>
                    <span className="value">$50/month</span>
                </div>
                <div className="program-field">
                    <FaVideo className="program-icon" />
                    <span className="label">Sessions/Lectures:</span>
                    <span className="value">Recorded</span>
                </div>
                <div className="program-field">
                    <FaPlayCircle className="program-icon" />
                    <span className="label">Recorded Lectures:</span>
                    <span className="value">Access provided</span>
                </div>
                <button className="register-btn" onClick={() => navigate('/fiqh-1')}>Learn More</button>
               </div>

                <div className="image-section">
                    <img className="middle-section" src={img5} alt="Qudoori book cover" onClick={() => navigate('/fiqh-2')} />
                </div>

                 <div className="program-details-card">
                <h3 className="program-heading">Program Details</h3>
                <div className="program-field">
                    <FaCalendarAlt className="program-icon" />
                    <span className="label">Start Date:</span>
                    <span className="value">February 2027</span>
                </div>
                <div className="program-field">
                    <FaClipboardCheck className="program-icon" />
                    <span className="label">Registrations:</span>
                    <span className="value">Open</span>
                </div>
                <div className="program-field">
                    <FaClock className="program-icon" />
                    <span className="label">Timings:</span>
                    <span className="value">Thu 7:00-8:00 PM</span>
                </div>
                   <div className="program-field">
                    <FaClock className="program-icon" />
                    <span className="label">Duration:</span>
                    <span className="value">1-2 years (subject to material coverage)</span>
                </div>
                <div className="program-field">
                    <FaUsers className="program-icon" />
                    <span className="label">Eligibility:</span>
                    <span className="value">No age/gender restriction</span>
                </div>
                <div className="program-field">
                    <FaMoneyBillWave className="program-icon" />
                    <span className="label">Fees:</span>
                    <span className="value">$50/month</span>
                </div>
                <div className="program-field">
                    <FaVideo className="program-icon" />
                    <span className="label">Sessions/Lectures:</span>
                    <span className="value">Recorded</span>
                </div>
                <div className="program-field">
                    <FaPlayCircle className="program-icon" />
                    <span className="label">Recorded Lectures:</span>
                    <span className="value">Access provided</span>
                </div>
                <button className="register-btn" onClick={() => navigate('/fiqh-2')}>Learn More</button>
            </div>
        </div>
                
                <div className="content-row program-row-bottom">
                {/* Left Column-Ascent to felicity */}
                <div className="info-section">
                    

                    <h4 style={{ marginTop: 30 }}>What you will learn</h4>
                    <ul className="learning-list">
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Islamic Fundamentals <FaUssunnah className="topic-icon" />
                        </li>
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Rules of Salah<FaPray className="topic-icon" />
                        </li>
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Rules of Sawm <FaBookOpen className="topic-icon" />
                        </li>
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Rules of Zakah  <FaBrain className="topic-icon" />
                        </li>
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Rules of Haj <FaHeart className="topic-icon" />
                        </li>
                         <li>
                            <FaCheckCircle className="check-icon" />
                            Live Zoom sessions <SiZoom className="topic-icon" />
                        </li>
                    </ul>
                </div>


                  {/* Right Column-Qudoori */}
                <div className="info-section">
                    

                    <h4 style={{ marginTop: 30 }}>What you will learn</h4>
                    <ul className="learning-list">
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Simplified Classical Texts of Jurists <FaUssunnah className="topic-icon" />
                        </li>
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Rules pretaining to worship<FaPray className="topic-icon" />
                        </li>
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Rules Pretaining to Transactions <FaBookOpen className="topic-icon" />
                        </li>
                        <li>
                            <FaCheckCircle className="check-icon" />
                            Rules of Nikaah/Divorce  <FaBrain className="topic-icon" />
                        </li>
                      
                         <li>
                            <FaCheckCircle className="check-icon" />
                            Live Zoom sessions <SiZoom className="topic-icon" />
                        </li>
                    </ul>
                </div>

            </div>
</div>


);

}

export function CoursesMain(){
    const navigate= useNavigate();
return(

    <div>
    <div className="course-category-header">
        <h3>📖 Maktab Online</h3>
    </div>
    <div className="content-row">
        {/* <div className="image-section"style={{backgroundImage:`url(${img1})`}}/> */}
         <div className="image-section">
         <img className="nav-course" src={img1} alt="no image found" onClick={()=>navigate("/maktab")} />
         </div>
   </div>

    <div className="course-category-header">
        <h3>🕮 Arabic</h3>
    </div>
   <div className="content-row">
                {/* Right Column */}
                <div className="image-section overlap-images">
                    <img className="nav-course" src={img2} onClick={()=>navigate("/arabic")} alt="Arabic books" />
                    <img className="nav-course overlap-second" src={img2b} onClick={()=>navigate("/arabic")} alt="Tasheel al-Nahw book cover" />
                </div>

                <div className="image-section">
                    <img className="nav-course" src={img3} onClick={()=>navigate("/arabic")} alt="no image found" />
                </div>
    </div>

    <div className="course-category-header">
        <h3>⚖️ Fiqh</h3>
    </div>
    <div className="content-row">
                {/* Right Column */}
                <div className="image-section">
                    <img className="nav-course" src={img4} onClick={()=>navigate("/fiqh")} alt="no image found" />
                </div>

                <div className="image-section">
                    <img className="nav-course" src={img5} onClick={()=>navigate("/fiqh")} alt="no image found" />
                </div>
    </div>


    </div>
);


}

export function Middle05(){
    const navigate=useNavigate();
    return(
        <div>
<div className="section">
        <h2 className="section-title">Our Vision</h2>
        <p className="section-text">
          At Iqra Foundation, our vision is to make traditional Islamic education accessible to Muslims 
          around the world — especially those who are unable to dedicate full-time hours to study due to 
          work, family, or other responsibilities. We aim to create flexible, high-quality educational 
          programs that allow individuals to deepen their understanding of the traditional Islamic Sciences without compromising 
          their daily obligations. We plan to start with both basic/intermediate courses in Arabic and Fiqh (Islamic Jurisprudence) for those with little or no knowledge whatsoever
          and for those who wish to futher their existing basic kowledge in these two subjects. See <a onClick={() => navigate("/courses")} style={{ cursor: "pointer", color: "#0d6efd", textDecoration: "underline" }}>Courses Page</a> for more details
        </p>
      </div>

      {/* Future Plans Section */}
      <div className="section alt-bg">
        <h2 className="section-title">Future Plans</h2>
        <p className="section-text">
          Looking ahead, based on progress and outcome of students and their interests, we plan to expand our offerings by introducing more 
          structured/advanced online courses in subjects of Tafseer/Hadith/Aqeedah, short 1-3 days crash courses on selected readings, and other programs inshallah.
          We are also working towards partnerships with other educational institutions/social services to broaden our reach and support community-based learning 
          hubs for those who prefer hybrid learning models.
        </p>
      </div>
    </div>
    );
}
