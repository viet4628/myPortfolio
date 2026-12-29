import { ArrowRight, Award, Download, FileText, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import {
  dictionary,
  heroTechPills,
  profileConfig,
  type Lang,
} from '@/data/portfolio';
import { HeroReveal } from './MotionPrimitives';
import { TechIcon } from './TechIcon';

interface HeroSectionProps {
  lang: Lang;
}

export function HeroSection({ lang }: HeroSectionProps) {
  const t = dictionary[lang];

  return (
    <section id="home" className="hero">
      <div className="hero-watermark" aria-hidden="true">
        {profileConfig.watermarkText}
      </div>

      <div className="wrap">
        <div className="hero-grid">
          <div className="hero-copy">
            <HeroReveal delay={0.04} className="hero-badges">
              <span className="hero-badge">
                <span className="hero-badge-dot" aria-hidden="true" />
                {t.heroBadges[0]}
              </span>
              <span className="hero-badge">
                <Award size={13} aria-hidden="true" />
                {t.heroBadges[1]}
              </span>
            </HeroReveal>

            <HeroReveal delay={0.1}>
              <h1 className="hero-heading">
                <span className="hero-greeting">{t.heroGreeting}</span>
                <span className="hero-name">{t.heroName}</span>
              </h1>
            </HeroReveal>

            <HeroReveal delay={0.18}>
              <p className="hero-lead">{t.heroLead}</p>
            </HeroReveal>

            <HeroReveal delay={0.24} className="hero-cta">
              <a className="btn-teal" href="#contact" data-testid="hero-cta-contact">
                <Mail size={15} />
                <span>{t.heroCtaPrimary}</span>
              </a>
              <a className="btn-dark" href="#projects" data-testid="hero-cta-projects">
                <span>{t.heroCtaSecondary}</span>
                <ArrowRight size={15} />
              </a>
              <a
                className="btn-dark"
                href={profileConfig.cvUrl}
                target="_blank"
                rel="noreferrer"
                data-testid="hero-cta-cv-view"
              >
                <FileText size={15} />
                <span>{t.heroCvView}</span>
              </a>
              <a
                className="btn-dark"
                href={`${profileConfig.cvUrl}?download`}
                data-testid="hero-cta-cv-download"
              >
                <Download size={15} />
                <span>{t.heroCvDownload}</span>
              </a>
            </HeroReveal>

            <HeroReveal delay={0.3} className="hero-pills" aria-label="Core technologies">
              {heroTechPills.map((tech) => (
                <span key={tech.label} className="tech-pill">
                  <TechIcon name={tech.label} size={14} />
                  <span>{tech.label}</span>
                </span>
              ))}
            </HeroReveal>
          </div>

          <HeroReveal delay={0.14} y={24} className="hero-visual">
            <div className="portrait-glow" aria-hidden="true" />
            <div className="portrait-stage">
              <div className="portrait-mask">
                <img
                  className="portrait-img"
                  src={`${import.meta.env.BASE_URL}${profileConfig.avatarPath}`}
                  alt={
                    lang === 'vi'
                      ? `Ảnh chân dung ${profileConfig.fullName.vi}`
                      : `Portrait of ${profileConfig.fullName.en}`
                  }
                  data-testid="img-hero-portrait"
                />
              </div>

              <div className="hero-role-stack">
                <span className="hero-role-eyebrow">{t.heroRoleEyebrow}</span>
                <p className="hero-role-title">
                  {t.heroRoleLine1}
                  <br />
                  {t.heroRoleLine2}
                </p>
              </div>
            </div>
          </HeroReveal>
        </div>

        <HeroReveal delay={0.36} className="hero-scroll-row">
          <a href="#about" className="scroll-indicator">
            <span className="scroll-mouse" aria-hidden="true">
              <motion.span
                className="scroll-dot"
                animate={{ y: [0, 8, 0], opacity: [1, 0.35, 1] }}
                transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}
              />
            </span>
            <span>{t.scrollDown}</span>
          </a>
        </HeroReveal>
      </div>
    </section>
  );
}
