import type { ComponentType } from 'react';
import {
  BriefcaseBusiness,
  Code2,
  Cpu,
  Database,
  Layers,
  Rocket,
  Server,
  Trophy,
} from 'lucide-react';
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

interface WatermarkIconProps {
  className?: string;
  size?: number;
  strokeWidth?: number;
}

function EducationWatermarkIcon({
  className,
  size = 270,
  strokeWidth = 0.9,
}: WatermarkIconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Cap base matching the internship graduation cap */}
      <path d="M6.4 11.7V16.6C6.4 18.2 8.9 19.5 12 19.5C15.1 19.5 17.6 18.2 17.6 16.6V11.7" />
      {/* Clean mortarboard diamond */}
      <path d="M2.4 9.5L12 5.1L21.6 9.5L12 13.9Z" fill="var(--card)" />
      {/* Straight hanging tassel from the left corner tip */}
      <path d="M3.3 9.9V17.4" />
      <circle cx="3.3" cy="18.2" r="0.7" fill="currentColor" stroke="none" />
      <path d="M2.6 20.6L3.3 18.9L4.0 20.6" />
    </svg>
  );
}

function MentorWatermarkIcon({
  className,
  size = 270,
  strokeWidth = 0.9,
}: WatermarkIconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Mentor standing on left */}
      <circle cx="9.1" cy="5.5" r="2.25" />
      <path d="M5.6 16.4V12.2C5.6 10.3 6.7 9.2 8.1 9.2L9.1 10.3L10.1 9.2C10.8 9.2 11.4 9.5 11.8 9.9" />
      <path d="M5.6 16.4C5.6 16.8 6.0 17.1 6.6 17.1" />
      {/* Student sitting in front-right */}
      <circle cx="14.5" cy="10.6" r="2.15" />
      <path d="M9.8 17.1C10.3 14.0 18.7 14.0 19.2 17.1" />
      {/* Desk line */}
      <path d="M6.4 17.1H11.1" />
      <path d="M17.9 17.1H20.3" />
      {/* Laptop */}
      <rect x="11.3" y="15.2" width="6.4" height="4.2" rx="0.5" fill="var(--card)" />
      <path d="M10.7 19.4L11.2 20.2H17.8L18.3 19.4" />
      <circle cx="14.5" cy="17.3" r="0.35" fill="currentColor" stroke="none" />
    </svg>
  );
}

function InternshipWatermarkIcon({
  className,
  size = 270,
  strokeWidth = 0.9,
}: WatermarkIconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Briefcase in back-right */}
      <path d="M9.6 6.2V4.6C9.6 4.1 10 3.7 10.5 3.7H15.5C16 3.7 16.4 4.1 16.4 4.6V6.2" />
      <rect x="5.8" y="6.2" width="14.4" height="11.2" rx="1.7" />
      <path d="M5.8 9.6L11.8 11.7" />
      <path d="M14.2 11.7L20.2 9.6" />
      <rect x="11.8" y="10.7" width="2.4" height="2.4" rx="0.4" fill="var(--card)" />
      {/* Graduation cap overlapping front bottom-left */}
      <path d="M4.8 15.6V18.6C4.8 19.6 6.3 20.4 8.2 20.4C10.1 20.4 11.6 19.6 11.6 18.6V15.6" fill="var(--card)" />
      <path d="M2.2 14.3L8.2 11.6L14.2 14.3L8.2 17.0Z" fill="var(--card)" />
      <path d="M2.8 14.6V19.6" />
      <circle cx="2.8" cy="20.1" r="0.55" fill="currentColor" stroke="none" />
    </svg>
  );
}

const iconMap: Record<SkillGroup['iconKey'], typeof Server> = {
  server: Server,
  database: Database,
  layers: Layers,
  cpu: Cpu,
  code: Code2,
  briefcase: BriefcaseBusiness,
};

const timelineWatermarks: readonly {
  Icon: ComponentType<WatermarkIconProps>;
  tone: 'teal' | 'gold' | 'sky';
}[] = [
  { Icon: EducationWatermarkIcon, tone: 'teal' },
  { Icon: Trophy, tone: 'gold' },
  { Icon: MentorWatermarkIcon, tone: 'teal' },
  { Icon: InternshipWatermarkIcon, tone: 'teal' },
  { Icon: Rocket, tone: 'sky' },
];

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
                        size={270}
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
