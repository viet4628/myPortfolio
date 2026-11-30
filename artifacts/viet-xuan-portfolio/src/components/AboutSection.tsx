import { Cpu, Database, Layers, Server } from 'lucide-react';
import {
  aboutFeatures,
  dictionary,
  profileConfig,
  type Lang,
} from '@/data/portfolio';
import { Reveal } from './MotionPrimitives';

interface AboutSectionProps {
  lang: Lang;
}

const featureIconMap = {
  server: Server,
  database: Database,
  layers: Layers,
  cpu: Cpu,
};

export function AboutSection({ lang }: AboutSectionProps) {
  const t = dictionary[lang];

  return (
    <section className="section-block" id="about">
      <div className="wrap">
        <div className="about-grid">
          <Reveal delay={0.04}>
            <div className="about-portrait-wrap">
              <img
                className="about-portrait-img"
                src={`${import.meta.env.BASE_URL}${profileConfig.avatarPath}`}
                alt={
                  lang === 'vi'
                    ? 'Ảnh đại diện của Nguyễn Xuân Việt'
                    : 'Portrait of Viet Xuan Nguyen'
                }
                data-testid="img-profile-avatar"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="about-top-row">
              <div>
                <span className="eyebrow-mono">{t.aboutEyebrow}</span>
                <h2 className="about-big-title">
                  <span className="about-title-prefix">{t.aboutTitlePrefix}</span>
                  <span className="about-title-accent">{t.aboutTitleAccent}</span>
                </h2>
              </div>
              <p className="about-role-note">{t.aboutRoleTag}</p>
            </div>

            <p className="about-copy">{t.aboutLead}</p>

            <div className="about-features-grid">
              {aboutFeatures.map((feat) => {
                const Icon = featureIconMap[feat.iconKey];
                return (
                  <article className="about-feature-card" key={feat.title.en}>
                    <div className="about-feature-icon" aria-hidden="true">
                      <Icon size={15} />
                    </div>
                    <h3>{feat.title[lang]}</h3>
                    <p>{feat.subtitle[lang]}</p>
                  </article>
                );
              })}
            </div>

            <p className="about-copy">{t.aboutSubLead}</p>

            <div className="about-stats-row">
              {t.aboutStats.map((stat) => (
                <div className="about-stat" key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>

            <div className="about-langs">
              <span className="about-langs-label">{t.languagesLabel}</span>
              <div className="about-langs-grid">
                {t.languages.map((item) => (
                  <div key={item.name}>
                    <div className="lang-bar-head">
                      <strong>{item.name}</strong>
                      <span>{item.level}</span>
                    </div>
                    <div className="lang-bar-track" aria-hidden="true">
                      <div
                        className="lang-bar-fill"
                        style={{ width: `${item.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
