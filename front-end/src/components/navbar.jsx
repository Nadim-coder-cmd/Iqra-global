import React from 'react';
import { Container, Nav, Navbar } from 'react-bootstrap';
import { useNavigate, useLocation } from 'react-router-dom';
import img from '../images/iqra.webp';

export const DashboardNav = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    return (
    <Navbar expand="lg" id="nav" className="site-navbar" sticky="top">
            <Container>
              <Navbar.Brand onClick={() => navigate("/")} className="site-navbar-brand">
                <img src={img} className="site-navbar-logo" onClick={() => navigate("/")} alt="Iqra Foundation logo"/>
                <span className="site-navbar-title">Iqra <span className="site-navbar-title-accent">Foundation</span></span>
              </Navbar.Brand>
              <Navbar.Toggle aria-controls="basic-navbar-nav" />
              <Navbar.Collapse id="basic-navbar-nav">
                <Nav className="ms-auto site-navbar-nav">
                  <Nav.Link className={isActive('/about') ? 'active' : ''} onClick={() => navigate("/about")}>About</Nav.Link>
                  <Nav.Link className={isActive('/courses') ? 'active' : ''} onClick={() => navigate("/courses")}>Courses</Nav.Link>
                  <Nav.Link className={isActive('/registration') ? 'active' : ''} onClick={() => navigate("/registration")}>Registration</Nav.Link>
                  <Nav.Link className="site-navbar-cta" onClick={() => navigate("/sign-in")}>Login / Sign Up</Nav.Link>
                </Nav>
              </Navbar.Collapse>
            </Container>
          </Navbar> )
}
