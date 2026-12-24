import '../App.css';
import { useNavigate } from 'react-router-dom';
import vid01 from '../videos/quran.mp4'
import vid02 from '../videos/maktab.mp4'
import vid03 from '../videos/quran2.mp4'
import vid04 from '../videos/fiqh.mp4'
import img from '../images/iqra.webp'
import { useEffect, useState } from 'react'
import staticBg from '../images/background_01.jpg'

// Skip heavy background videos on phones / reduced-motion to save data and battery
function useSkipVideo() {
  const query = '(max-width: 768px), (prefers-reduced-motion: reduce)';
  const [skip, setSkip] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setSkip(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return skip;
}

function HeroVideo({ video, eyebrow, title, subtitle, ctaText, ctaTarget }) {
  const navigate = useNavigate();
  const skipVideo = useSkipVideo();

  return (
    <div className="video-header">
      {skipVideo ? (
        <div className="hero-static-bg" style={{ backgroundImage: `url(${staticBg})` }} />
      ) : (
        <video autoPlay muted loop playsInline preload="metadata" className="background-video">
          <source src={video} type="video/mp4" />
        </video>
      )}
      <div className="hero-overlay" />
      <div className="hero-geo-pattern" />

      <div className="header-content">
        <span className="hero-eyebrow">✦ {eyebrow} ✦</span>
        <h1 className="hero-title">{title}</h1>
        <p className="hero-subtitle">{subtitle}</p>
        {ctaText && (
          <button className="hero-cta" onClick={() => navigate(ctaTarget)}>
            {ctaText}
          </button>
        )}
      </div>
    </div>
  );
}

export const Header1 = () => (
  <HeroVideo
    video={vid01}
    eyebrow="Where Learning Never Ends"
    title="Iqra Foundation"
    subtitle={'Abdullah ibn Amr ibn-ul-Aaas رضي الله عنه reports the Noble Messenger of Allah ﷺ saying: "Recite and climb the ranks of Paradise, and recite in a slow, measured, rhythmic manner, the way you used to recite in the world." (Tirmizi, Nasaai, Abu Dawud, Ahmed)'}
    ctaText="Explore Our Courses"
    ctaTarget="/courses"
  />
);

export const Header2 = () => (
  <HeroVideo
    video={vid02}
    eyebrow="Maktab Online Program"
    title="Nurturing the Next Generation"
    subtitle="Flexible, live online classes for children and adults alike — building a strong foundation in Quran, Tajweed, and Islamic character."
  />
);

export const Header3 = () => (
  <HeroVideo
    video={vid03}
    eyebrow="Arabic Language Program"
    title="Unlock the Language of the Quran"
    subtitle="Structured, beginner-to-intermediate Arabic courses built on classical texts and taught with modern, interactive methods."
  />
);

export const Header4 = () => (
  <HeroVideo
    video={vid04}
    eyebrow="Fiqh — Islamic Jurisprudence"
    title="Master the Rulings of Worship & Life"
    subtitle="Study the classical texts of the jurists, from the fundamentals of worship to the finer points of transactions and family law."
  />
);

export const Header5 = () => (
  <div className="welcome text-white text-center">
    <div className="hero-geo-pattern" />
    <span className="hero-eyebrow">✦ Our Story ✦</span>
    <img src={img} alt="Iqra Foundation logo" className="welcome-logo" />
    <h1 className="display-4 fw-bold hero-title">About Us</h1>
    <p className="about-text mt-3">
      Iqra Foundation aims to deliver traditional Islamic knowledge to students (children and adults alike)
      who are unable to attend full-time classes due to other occupations. We began with a small sized class of only 4 students who wished to enhance their basic level of Arabic and now wish to expand our services to a larger audience of interested, dedicated, and students eager to learn.
      The Shaykh has completed his formal education and training in the traditional Islamic Sciences
      from the well-known seminary situated in Bury, UK. He received ijāzah (permission) in ḥadīth
      and the other Sciences from scholars of high calibre, including Shaykh Yusuf Motala (RA),
      Mufti Shabbir Ahmed, and Shaykh Abdur Raheem Limbada.
      He holds extensive experience (10+ years) in teaching and has expertise in the sciences of
      Ḥadīth, Tafsīr, and Arabic.
    </p>
  </div>
);
