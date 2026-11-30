
import React, { useEffect, useRef, useState } from "react";

import Services from "../components/Services.jsx";
import Testimonials from "../components/Testimonials.jsx";

import {
  SOLUTIONS,
  PHONE_DISPLAY,
  PHONE_HREF,
  EMAIL,
} from "../data.js";

import "../styles/Company.css";

export default function Company() {
  const solutionsTrackRef = useRef(null);
  const [activeSolution, setActiveSolution] = useState(0);

  // Scroll to selected solution
  const goToSolution = (index) => {
    const track = solutionsTrackRef.current;
    if (!track) return;

    const slider = track.parentElement;
    const cards = track.children;

    if (!cards[index]) return;

    slider.scrollTo({
      left: cards[index].offsetLeft - track.offsetLeft,
      behavior: "smooth",
    });

    setActiveSolution(index);
  };

  // Automatic solution slider
  useEffect(() => {
    if (!SOLUTIONS || SOLUTIONS.length <= 1) return;

    const timer = setInterval(() => {
      setActiveSolution((current) => {
        const next = (current + 1) % SOLUTIONS.length;
        const track = solutionsTrackRef.current;

        if (track && track.children[next]) {
          const slider = track.parentElement;

          slider.scrollTo({
            left:
              track.children[next].offsetLeft -
              track.offsetLeft,
            behavior: "smooth",
          });
        }

        return next;
      });
    }, 3500);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="company-page">

      {/* ABOUT INTRO */}
      <section className="company-intro">
        <div className="company-container">

          <div className="company-breadcrumb">
            <a href="/">Home</a>
            <span>»</span>
           <strong>Company</strong>
          </div>

          <h1>About Aiscor</h1>

          <p>
            Since 2015, we have been building practical technology
            solutions for businesses worldwide, from websites and
            applications to custom software and digital solutions.
          </p>

        </div>
      </section>

      {/* SERVICES */}
      <Services />

      {/* WHO AISCOR BUILDS FOR */}
      <section className="company-audience">
        <div className="company-audience-panel">

          <h2>
            Who AISCOR <span>builds for?</span>
          </h2>

          <p className="company-audience-lead">
            AISCOR serves startups, growing companies, and established
            companies with complex technology needs.
          </p>

          <p>
            We work with companies that need a reliable technology partner
            to develop a new product, improve an existing solution, or solve
            a business problem. We can build a business website, e-commerce
            site, mobile app, custom software, SaaS product, automation, or
            system integration to your specifications.
          </p>

          <p>
            We have worked in many industries and businesses, each with its
            own customers, processes, and challenges. Our approach isn't
            uniform. We'll learn your business and create technology that
            works for you.
          </p>

          <p>
            AISCOR builds technology for your business, whether you're a
            small business looking to build a digital presence, a growing
            company looking to automate operations, or an established
            organization needing custom software.
          </p>

        </div>
      </section>

      {/* BUSINESS SOLUTIONS SLIDER */}
      <section
        className="company-solutions"
        id="business-solutions"
      >
        <div className="company-container">

          <h2>
            Solutions for <span>Your Business</span>
          </h2>

          <div className="company-solutions-slider">
            <div
              className="company-solution-track"
              ref={solutionsTrackRef}
            >
              {SOLUTIONS.map((solution) => (
                <article
                  className="company-solution-card"
                  key={solution.title}
                >
                  <h3>{solution.title}</h3>
                  <p>{solution.description}</p>
                </article>
              ))}
            </div>
          </div>

          {/* SLIDER DOTS */}
          <div className="company-solution-dots">
            {SOLUTIONS.map((solution, index) => (
              <button
                type="button"
                key={solution.title}
                className={
                  activeSolution === index ? "active" : ""
                }
                onClick={() => goToSolution(index)}
                aria-label={`Go to ${solution.title}`}
                aria-current={
                  activeSolution === index ? "true" : undefined
                }
              />
            ))}
          </div>

        </div>
      </section>

      {/* TESTIMONIALS */}
      <Testimonials />

      {/* WEBSITE CTA */}
      <section className="company-website-cta">
        <div className="company-container">

          <span>LOOKING FOR A HELPING HAND AND</span>

          <h2>
            A Website That
            <br />
            <strong>Works Hard?</strong>
          </h2>

          <p>
            Your input at every stage, regular check-ins and no surprises
            at launch.
          </p>

        </div>
      </section>

      {/* ORANGE SERVICE STRIP */}
      <section className="company-orange-strip">
        <div className="company-orange-track">

          {[1, 2].map((item) => (
            <div
              className="company-orange-content"
              key={item}
            >
              <span>Custom Software</span><b>✦</b>
              <span>Website Development</span><b>✦</b>
              <span>Mobile App Development</span><b>✦</b>
              <span>Web Application Development</span><b>✦</b>
              <span>Digital Marketing</span><b>✦</b>
            </div>
          ))}

        </div>
      </section>

      {/* READY TO GROW */}
      <section className="company-grow">
        <div className="company-container company-grow-inner">

          <div className="company-grow-copy">
            <h2>
              Ready to
              <br />
              <span>Grow?</span>
            </h2>

            <p>
              Tell us what you need to build or improve and we'll get back
              to you as soon as we can.
            </p>
          </div>

          <div className="company-contact-card">

            <span>Call Us</span>
            <a href={PHONE_HREF}>
              {PHONE_DISPLAY}
            </a>

            <span>Email</span>
            <a href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>

            <a
              className="company-quote-button"
              href="/contact"
            >
              Get a Quote
            </a>

          </div>

        </div>
      </section>

    </div>
  );
}
