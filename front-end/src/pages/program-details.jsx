import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { DashboardNav } from '../components/navbar';
import { SiteFooter } from '../components/footer';

function courseSchema(data) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Course",
    "name": data.title,
    "description": data.synopsis,
    "provider": {
      "@type": "Organization",
      "name": "Iqra Foundation",
      "sameAs": "https://iqra-global.com"
    },
    "url": "https://iqra-global.com" + data.path,
    "courseMode": "online",
    "educationalLevel": data.level,
    "inLanguage": "en",
    "isAccessibleForFree": false,
    "offers": {
      "@type": "Offer",
      "category": "Paid",
      "availability": "https://schema.org/InStock",
      "url": "https://iqra-global.com/registration"
    },
    "hasCourseInstance": {
      "@type": "CourseInstance",
      "courseMode": "online",
      "courseWorkload": "PT2H",
      "instructor": {
        "@type": "Organization",
        "name": "Iqra Foundation"
      }
    }
  });
}

function ProgramOverview({ data }) {
  const navigate = useNavigate();

  return (
    <div>
      <Helmet>
        <title>{data.title} – Iqra Foundation</title>
        <meta name="description" content={data.synopsis.slice(0, 155)} />
        <meta property="og:title" content={data.title + ' – Iqra Foundation'} />
        <meta property="og:description" content={data.synopsis.slice(0, 155)} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={"https://iqra-global.com" + data.path} />
        <meta property="og:image" content="https://iqra-global.com/iqra-og.webp" />
        <script type="application/ld+json">{courseSchema(data)}</script>
      </Helmet>
      <DashboardNav />
      <div className="program-synopsis-page">
        <div className="program-synopsis-card">
          <span className="hero-eyebrow">✦ Course Overview ✦</span>
          <h2 className="program-synopsis-title">{data.title}</h2>
          <p className="program-synopsis-text">{data.synopsis}</p>
          {data.bookNote && (
            <p className="program-synopsis-text program-synopsis-book">{data.bookNote}</p>
          )}
          <div className="register-btn-group program-synopsis-actions">
            <button className="register-btn program-synopsis-btn" onClick={() => navigate('/registration')}>
              Register Now
            </button>
            <span className="pay-later-text">Pay at the end of 1st month</span>
          </div>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}

const MAKTAB_ONLINE = {
  title: 'Maktab Online',
  path: '/maktab-online',
  level: 'Beginner',
  synopsis: 'Open to boys/men of all ages. Girls only 10 and under. Maktab Online builds the foundations of Quran recitation and basic Islamic knowledge through structured, live online classes.',
};

const ARABIC_1 = {
  title: 'Arabic I - Beginners',
  path: '/arabic-1',
  level: 'Beginner',
  synopsis: 'Arabic I introduces students with little to no prior exposure to the Arabic language, laying the groundwork in vocabulary, sentence structure, and grammar needed to progress to more advanced study.',
};

const ARABIC_2 = {
  title: 'Arabic II - Intermediate',
  path: '/arabic-2',
  level: 'Intermediate',
  synopsis: 'Arabic II builds on the foundations laid in Arabic I, deepening grammar and vocabulary while introducing students to more advanced sentence construction and classical terminology.',
  bookNote: 'Course text: Hidayat al-Nahw ("The Guidance in Arabic Grammar"). This widely-used Darul Uloom textbook is based on the classical Al-Kafiya and presents the rules of Arabic syntax (nahw) in three parts — nouns (ism), verbs (fi’l), and particles (harf) — building each chapter on the last so students gain a thorough, structured grounding in sentence construction and case endings.',
};

const FIQH_1 = {
  title: 'Fiqh I - Beginners (Ascent to Felicity)',
  path: '/fiqh-1',
  level: 'Beginner',
  synopsis: 'Fiqh I covers the fundamentals of Islamic Jurisprudence through the classical text Ascent to Felicity, focusing on the essential rulings of worship that every Muslim should know.',
  bookNote: 'Course text: Ascent to Felicity (Maraqi al-Sa’adat) by Imam Hasan al-Shurunbulali. A concise yet comprehensive Hanafi primer covering the Islamic creed alongside the five pillars of worship, as well as rulings on slaughtering, sacrifice, and hunting — long regarded as one of the most trusted introductory texts for students of Hanafi fiqh.',
};

const FIQH_2 = {
  title: 'Fiqh II - Intermediate (Qudoori)',
  path: '/fiqh-2',
  level: 'Intermediate',
  synopsis: 'Fiqh II introduces students to the classical text Al-Qudoori, exploring rulings pertaining to worship, transactions, and family matters in greater depth.',
  bookNote: 'Course text: Mukhtasar al-Quduri by Imam Abu’l-Husayn al-Quduri. A foundational Hanafi manual compiled from the school’s established transmissions, spanning purification, prayer, zakah, fasting, hajj, business transactions, marriage and family law, and judicial matters — one of the most widely studied texts in the Hanafi tradition.',
};

export function MaktabOnlineDetails() {
  return <ProgramOverview data={MAKTAB_ONLINE} />;
}

export function ArabicIDetails() {
  return <ProgramOverview data={ARABIC_1} />;
}

export function ArabicIIDetails() {
  return <ProgramOverview data={ARABIC_2} />;
}

export function FiqhIDetails() {
  return <ProgramOverview data={FIQH_1} />;
}

export function FiqhIIDetails() {
  return <ProgramOverview data={FIQH_2} />;
}
