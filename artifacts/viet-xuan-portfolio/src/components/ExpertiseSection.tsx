import {
  Bot,
  BriefcaseBusiness,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  GraduationCap,
  Layers,
  Server,
  ServerCog,
  Terminal,
  Trophy,
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import {
  dictionary,
  services,
  skillGroups,
  timeline,
  type Lang,
  type SkillGroup,
} from '@/data/portfolio';
import { Reveal } from './MotionPrimitives';
import { TechIcon } from './TechIcon';

interface ExpertiseSectionProps {
  lang: Lang;
}

const iconMap: Record<SkillGroup['iconKey'], typeof Server> = {
  server: Server,
  database: Database,
  layers: Layers,
  cpu: Cpu,
  code: Code2,
  briefcase: BriefcaseBusiness,
};

const timelineWatermarks = [
  { Icon: GraduationCap, tone: 'teal' },
  { Icon: Trophy, tone: 'gold' },
  { Icon: Terminal, tone: 'teal' },
  { Icon: ServerCog, tone: 'sky' },
  { Icon: Bot, tone: 'teal' },
] as const;

export function ExpertiseSection({ lang }: ExpertiseSectionProps) {
  const t = dictionary[lang];

  return (
    <div id="expertise">
      {/* Skills & Technologies (2-column cards) */}
      <section className="section-block">
        <div className="wrap">
          <Reveal className="section-head-block">
            <span className="eyebrow-mono">{t.skillsEyebrow}</span>
            <h2 className="section-title">{t.skillsTitle}</h2>
          </Reveal>

          <div className="skills-grid-2col">
            {skillGroups.map((group, idx) => {
              const Icon = iconMap[group.iconKey];
              return (
                <Reveal key={group.id} delay={idx * 0.05}>
                  <article className="skill-box">
                    <div className="skill-box-head">
                      <div className="skill-icon-badge" aria-hidden="true">
                        <Icon size={17} />
                      </div>
                      <h3>{group.title[lang]}</h3>
                    </div>
                    <div className="skill-pills-wrap">
                      {group.items.map((item) => (
                        <span className="skill-pill-item" key={item}>
                          <TechIcon name={item} size={14} />
                          <span>{item}</span>
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Experience & Education Timeline */}
      <section className="section-block" id="journey">
        <div className="wrap">
          <Reveal className="section-head-block">
            <span className="eyebrow-mono">{t.timelineEyebrow}</span>
            <h2 className="section-title">{t.timelineTitle}</h2>
          </Reveal>

          <div className="timeline-wrap">
            {timeline[lang].map((stage, idx) => {
              const wm = timelineWatermarks[idx] ?? timelineWatermarks[0];
              const WmIcon = wm.Icon;
              return (
                <Reveal key={stage.period} delay={idx * 0.06}>
                  <article className="timeline-card">
                    <span className="timeline-node" aria-hidden="true" />
                    <div
                      className={`timeline-watermark-layer is-${wm.tone}`}
                      aria-hidden="true"
                    >
                      <WmIcon
                        className="timeline-watermark-icon"
                        size={310}
                        strokeWidth={0.9}
                      />
                    </div>
                    <div className="timeline-card-body">
                      <div className="timeline-card-head">
                        <span className="timeline-period">{stage.period}</span>
                        <span className="timeline-stage-pill">{stage.stage}</span>
                      </div>
                      <h3>{stage.title}</h3>
                      {stage.subtitle && (
                        <p className="timeline-subtitle">{stage.subtitle}</p>
                      )}
                      <ul>
                        {stage.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                      <div className="timeline-tags">
                        {stage.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                      {stage.repoUrl && (
                        <div className="timeline-links">
                          <a
                            className="timeline-repo-pill"
                            href={stage.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            data-testid="link-sysmac-robot-repo"
                          >
                            <FaGithub size={13} />
                            <span>{stage.repoLabel ?? stage.repoUrl}</span>
                            <ExternalLink size={12} />
                          </a>
                        </div>
                      )}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services / How I Can Help (3x2 grid with 01..06 gold badges) */}
      <section className="section-block" id="services">
        <div className="wrap">
          <Reveal className="section-head-block">
            <span className="eyebrow-mono">{t.servicesEyebrow}</span>
            <h2 className="section-title">{t.servicesTitle}</h2>
          </Reveal>

          <div className="services-grid">
            {services.map((service, idx) => (
              <Reveal key={service.number} delay={idx * 0.05}>
                <article className="service-card">
                  <span className="service-num-badge">{service.number}</span>
                  <h3>{service.title[lang]}</h3>
                  <p>{service.description[lang]}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
