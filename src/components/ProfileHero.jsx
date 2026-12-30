import React from "react";

export default function ProfileHero({ profile }) {
  return (
    <section className="profile-hero" aria-label="Profile overview">
      <div className="portrait-frame hero-portrait" aria-label={`${profile.name} portrait placeholder`}>
        {profile.monogram}
      </div>
      <div className="hero-text">
        <h1 className="profile-name hero-name">{profile.name}</h1>
        <p className="profile-role">{profile.role}</p>
        <p className="profile-bio">{profile.bio}</p>
        <div className="hero-cv-mobile">
          <a
            href={profile.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            Open CV
          </a>
          <a
            href={profile.cvUrl}
            download={profile.cvDownloadName}
            className="btn-primary"
          >
            Download CV (PDF)
          </a>
        </div>
      </div>
    </section>
  );
}
