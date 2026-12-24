import React, { useState } from 'react';
import { Container, Nav, Navbar } from 'react-bootstrap';
import { useNavigate, useLocation } from 'react-router-dom';
import img from '../images/iqra.webp';

export const DashboardNav = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [expanded, setExpanded] = useState(false);

    const go = (path) => {
        setExpanded(false);
        navigate(path);
    };

    const isActive = (path) => location.pathname === path;

    return (
    <Navbar expand="lg" id="nav" className="site-navbar" sticky="top" expanded={expanded} onToggle={setExpanded}>
            <Container>
              <Navbar.Brand onClick={() => go("/")} className="site-navbar-brand">
                <img src={img} className="site-navbar-logo" onClick={() => go("/")} alt="Iqra Foundation logo"/>
                <span className="site-navbar-title">Iqra <span className="site-navbar-title-accent">Foundation</span></span>
              </Navbar.Brand>
              <Navbar.Toggle aria-controls="basic-navbar-nav" aria-label="Toggle navigation menu" />
              <Navbar.Collapse id="basic-navbar-nav">
                <Nav className="ms-auto site-navbar-nav">
                  <Nav.Link className={isActive('/about') ? 'active' : ''} onClick={() => go("/about")}>About</Nav.Link>
                  <Nav.Link className={isActive('/courses') ? 'active' : ''} onClick={() => go("/courses")}>Courses</Nav.Link>
                  <Nav.Link className={isActive('/registration') ? 'active' : ''} onClick={() => go("/registration")}>Registration</Nav.Link>
                  <Nav.Link className="site-navbar-cta" onClick={() => go("/sign-in")}>Login / Sign Up</Nav.Link>
                </Nav>
              </Navbar.Collapse>
            </Container>
          </Navbar> )
}
