import React from "react";
import { Helmet } from 'react-helmet-async';

import img1 from '../images/quran.jpg';

import img2 from '../images/hidaya-tun-nahw.jpeg';
import img4 from '../images/fiqh1.jpg'


import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import 'bootstrap/dist/css/bootstrap.min.css';
import Carousel from 'react-bootstrap/Carousel';

import '../App.css';

import { DashboardNav } from "../components/navbar";
import { SiteFooter } from "../components/footer";

import {Header1} from '../components/header'
import {Header2} from '../components/header'
import {Header3} from '../components/header'
import {Header4} from '../components/header'
import {Header5} from '../components/header'


import {Title01} from '../components/section-titles'
import {Title02} from '../components/section-titles'
import {Title03} from '../components/section-titles'
import {Title04} from '../components/section-titles'
import {Title05} from '../components/section-titles'

import {Middle01} from '../components/middle-sections'
import {Middle02} from '../components/middle-sections'
import {Middle03} from '../components/middle-sections'
import {CoursesMain} from '../components/middle-sections'
import {Middle05} from '../components/middle-sections'

import {useNavigate} from "react-router-dom";



export const Home = () => {

const navigate = useNavigate();

const courses = [
    { level: "Maktab-online", title: "Learn the basics", text: "Start your journey with the Quran.", link:"/maktab" },
    { level: "Arabic", title: "Build on your skills", text: "Enhance your knowledge.", link:"/arabic" },
    { level: "Fiqh", title: "Master the subject", text: "Study of classical texts of jurists.", link:"/fiqh" }
  ];

  return (
    <div className="container-fluid px-0">
      <head><meta name="google-site-verification" content="sAg5JfN7bGqsXFYCOIs-eG9ZZqLzp5JGB2JyXXuz0ik" /></head>
      
      <Helmet>
        <title>Iqra Foundation – Online Islamic Learning | Quran, Arabic & Fiqh</title>
        <meta name="description" content="Iqra Foundation offers live online Quran, Arabic, and Fiqh courses for all ages. Structured, affordable, and taught by qualified instructors. Enrol today." />
        
        <meta property="og:title" content="Iqra Foundation – Online Islamic Learning" />
        <meta property="og:description" content="Live online Quran, Arabic, and Fiqh courses for all ages. Structured, affordable, and taught by qualified instructors." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://iqra-global.com/" />
        <meta property="og:image" content="https://iqra-global.com/iqra-og.webp" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
      </Helmet>
      {/* Navbar */}
      
      <DashboardNav/>
   
      {/* Welcome Section */}
     <Header1/>
        

      {/*  Section Title */}
      <Title05/>

       {/*  Featured courses display */}
    <Carousel className="my-4 featured-carousel" controls={false} interval={4000} pause={false}>
   <Carousel.Item>
    <img
      className="featured-carousel-img featured-carousel-img-lg"
      src={img1}
      alt="Student reciting the Quran during an Iqra Foundation online class"
    />
    <Carousel.Caption>
      <h3>Learn Quran</h3>
      <p>Start your journey with the holy Quran.</p>
    </Carousel.Caption>
  </Carousel.Item>

  <Carousel.Item>
    <img
      className="featured-carousel-img featured-carousel-img-lg"
      src={img2}
      alt="Arabic grammar textbook used in Iqra Foundation's Arabic courses"
    />
    <Carousel.Caption>
      <h3>Arabic</h3>
      <p>Enhance/refine your basic level of Arabic.</p>
    </Carousel.Caption>
  </Carousel.Item>

  <Carousel.Item>
    <img
      className="featured-carousel-img"
      src={img4}
      alt="Classical Fiqh text studied in Iqra Foundation's jurisprudence courses"
    />
    <Carousel.Caption>
      <h3>Fiqh</h3>
      <p>Gain a better grasp at jurisprudence of Worship/Transactions</p>
    </Carousel.Caption>
  </Carousel.Item>
  </Carousel>


      
      <div className="course-cards d-flex flex-wrap justify-content-center gap-4 py-5">
  {courses.map((course, index) => (
    <Card key={index} className="custom-card shadow-lg border-0" style={{ width: '22rem' }}>
      <Card.Header className="custom-card-header text-color text-center">
        <h5 className="mb-0">{course.level}</h5>
      </Card.Header>
      <Card.Body className="custom-card-body d-flex flex-column justify-content-between">
        <div>
          <Card.Title className="text-dark">{course.title}</Card.Title>
          <Card.Text className="text-secondary">{course.text}</Card.Text>
        </div>
        <Button variant="dark" onClick={() => navigate(course.link)} className="mt-3">
          Program Details
        </Button>
      </Card.Body>
    </Card>
  ))}
</div>

    <SiteFooter/>
    </div>
  );

}

export function Courses(){
return(
<div className="container">
<Helmet>
  <title>All Courses – Iqra Foundation | Quran, Arabic & Fiqh Online</title>
  <meta name="description" content="Browse all online Islamic courses at Iqra Foundation — Maktab Online, Arabic I & II, and Fiqh I & II. Live classes, qualified instructors, flexible scheduling." />
  <meta property="og:title" content="All Courses – Iqra Foundation" />
  <meta property="og:description" content="Browse Maktab Online, Arabic, and Fiqh courses. Live classes with qualified instructors." />
  <meta property="og:url" content="https://iqra-global.com/courses" />
</Helmet>
<DashboardNav/>
<Header1/>
<Title01/>
<CoursesMain/>

<SiteFooter/>
</div>

);}

export function Maktab(){
    return(
       <div className="container maktab-page">
      <Helmet>
        <title>Maktab Online – Quran & Islamic Basics | Iqra Foundation</title>
        <meta name="description" content="Maktab Online at Iqra Foundation teaches Quran recitation and foundational Islamic knowledge through live online classes. Open to all ages." />
        <meta property="og:title" content="Maktab Online – Iqra Foundation" />
        <meta property="og:description" content="Live online Quran recitation and Islamic basics. Open to boys and men of all ages; girls 10 and under." />
        <meta property="og:url" content="https://iqra-global.com/maktab" />
      </Helmet>
      {/* Navbar */}

    <DashboardNav/>
    {/* Welcome Section */}
     <Header2/>
     <Title02/>

     <Middle01/>

     <SiteFooter/>
</div>
    );
  }

export function Arabic(){
    return(
       <div className="container">
      <Helmet>
        <title>Arabic Courses – Beginners & Intermediate | Iqra Foundation</title>
        <meta name="description" content="Learn Arabic online with Iqra Foundation. Arabic I covers vocabulary and grammar fundamentals; Arabic II deepens classical language skills for Quran and Islamic texts." />
        <meta property="og:title" content="Arabic Courses – Iqra Foundation" />
        <meta property="og:description" content="Online Arabic courses from beginner to intermediate. Build the language skills to read the Quran and classical Islamic texts." />
        <meta property="og:url" content="https://iqra-global.com/arabic" />
      </Helmet>
      {/* Navbar */}
      
  
      <DashboardNav/>

      {/* Welcome Section */}
    <Header3/>
   <Title03/>
      {/* Courses Section */}
      <Middle02/>
      <SiteFooter/>
    </div>
    );
}

export function Fiqh(){
    return(
       <div className="container">
      <Helmet>
        <title>Fiqh Courses – Islamic Jurisprudence Online | Iqra Foundation</title>
        <meta name="description" content="Study Hanafi Fiqh online with Iqra Foundation. Fiqh I covers Ascent to Felicity; Fiqh II studies Al-Qudoori. Qualified instructors, live classes." />
        <meta property="og:title" content="Fiqh Courses – Iqra Foundation" />
        <meta property="og:description" content="Online Hanafi jurisprudence courses covering worship, transactions, and family law from classical texts." />
        <meta property="og:url" content="https://iqra-global.com/fiqh" />
      </Helmet>
      {/* Navbar */}
      
      <DashboardNav/> 

      {/* Welcome Section */}
      <Header4/>
    {/* Section Title */}
      <Title04/>
      {/* Courses Section */}
      <Middle03/>
      <SiteFooter/>
        </div>
    );
}

export function About(){
  
return (
  
    <div className="container-fluid px-0">
      <Helmet>
        <title>About Us – Iqra Foundation | Our Mission & Vision</title>
        <meta name="description" content="Learn about Iqra Foundation's mission to make authentic Islamic education accessible online. Meet our team and discover our vision for modern Islamic learning." />
        <meta property="og:title" content="About Iqra Foundation" />
        <meta property="og:description" content="Our mission is to make authentic Islamic education accessible to everyone, everywhere, through structured online learning." />
        <meta property="og:url" content="https://iqra-global.com/about" />
      </Helmet>
      {/* Navbar */}
      <DashboardNav />

      {/* Welcome Section */}
      <Header5/>

      {/* Our Vision Section */}
      <Middle05/>
      <SiteFooter/>
      </div>
  );
}

