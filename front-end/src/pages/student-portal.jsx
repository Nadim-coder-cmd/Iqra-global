import React from "react";
import { DashboardNav } from "../components/navbar";
import { SiteFooter } from "../components/footer";
import 'bootstrap/dist/css/bootstrap.min.css';
import '../App.css';

export function StudentPortal() {
  return (
    <>
      <DashboardNav />
      <main
        className="d-flex flex-column justify-content-center align-items-center text-center px-3"
        style={{ minHeight: "60vh" }}
      >
        <h1 className="fw-bold mb-3">Student Portal</h1>
        <p className="fs-5 mb-0" style={{ maxWidth: 600 }}>
          The student portal page is currently being built. We appreciate your patience.
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
