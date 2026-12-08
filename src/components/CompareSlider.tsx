"use client";

import { useState } from "react";

// "Template Site vs NDS-Built" drag slider. Left = generic template, right = NDS-built.
export default function CompareSlider() {
  const [pos, setPos] = useState(50);

  return (
    <div
      className="compare-slider"
      style={{ "--compare-pos": `${pos}%` } as React.CSSProperties}
    >
      {/* BEFORE */}
      <div className="compare-panel compare-before">
        <span className="compare-label compare-label-bad">Generic Template</span>
        <div className="compare-site compare-site-bad">
          <div className="compare-browser">
            <div className="compare-browser-dots">
              <span />
              <span />
              <span />
            </div>
            <span className="compare-browser-url">free-template-123.com</span>
          </div>
          <div className="compare-site-inner">
            <div className="bad-popup">🎉 CLICK HERE!!! 50% OFF!!!</div>
            <nav className="bad-nav">
              <span className="bad-logo">MyBiz</span>
              <span>Home</span>
              <span>About</span>
              <span>Services</span>
              <span>Gallery</span>
              <span>Blog</span>
              <span>Contact</span>
            </nav>
            <div className="bad-hero">
              <h3>WELCOME TO OUR WEBSITE!!!</h3>
              <p>We are the best company in the world since 1999</p>
              <span className="bad-btn">CLICK NOW →</span>
            </div>
            <div className="bad-cards">
              {[1, 2, 3].map((n) => (
                <div key={n} className="bad-card">
                  <div className="bad-img">📷</div>
                  <span>Service {n}</span>
                </div>
              ))}
            </div>
            <p className="compare-caption bad-caption">Slow · Cluttered · No branding · Mobile broken</p>
          </div>
        </div>
      </div>

      {/* AFTER */}
      <div className="compare-panel compare-after">
        <span className="compare-label compare-label-good">NDS Innovation</span>
        <div className="compare-site compare-site-good">
          <div className="compare-browser">
            <div className="compare-browser-dots">
              <span />
              <span />
              <span />
            </div>
            <span className="compare-browser-url">mybiz.com</span>
          </div>
          <div className="compare-site-inner">
            <nav className="good-nav">
              <span className="good-logo">MyBiz</span>
              <span className="good-nav-links">
                <i />
                <i />
                <i />
              </span>
              <span className="good-nav-cta">Contact</span>
            </nav>
            <div className="good-hero">
              <h3>Grow your business online</h3>
              <p>Trusted service since 1999 — clean, fast &amp; mobile-first.</p>
              <div className="good-btns">
                <span className="good-btn-primary">Get a Quote</span>
                <span className="good-btn-outline">Our Work</span>
              </div>
            </div>
            <div className="good-stats">
              <div>
                <strong>25+</strong>
                <small>Years</small>
              </div>
              <div>
                <strong>500+</strong>
                <small>Clients</small>
              </div>
              <div>
                <strong>4.9★</strong>
                <small>Rating</small>
              </div>
            </div>
            <div className="good-cards">
              {[
                ["💼", "Service 1"],
                ["⚙️", "Service 2"],
                ["📈", "Service 3"],
              ].map(([icon, label]) => (
                <div key={label} className="good-card">
                  <span>{icon}</span>
                  <small>{label}</small>
                </div>
              ))}
            </div>
            <p className="compare-caption good-caption">Fast · Clean · On-brand · Mobile-first</p>
          </div>
        </div>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        className="compare-range"
        aria-label="Compare template vs NDS-built website"
      />
      <div className="compare-handle" style={{ left: `${pos}%` }} aria-hidden="true" />
    </div>
  );
}