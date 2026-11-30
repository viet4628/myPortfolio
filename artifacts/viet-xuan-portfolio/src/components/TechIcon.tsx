import type { ComponentType } from 'react';
import { Cable, Cpu, Database, Globe, Radio, Server } from 'lucide-react';
import { FaAws, FaJava } from 'react-icons/fa';
import {
  SiCplusplus,
  SiCss,
  SiDocker,
  SiEspressif,
  SiFastapi,
  SiFlutter,
  SiGit,
  SiHibernate,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiLinux,
  SiMqtt,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNginx,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiSocketdotio,
  SiSpring,
  SiSpringboot,
  SiStmicroelectronics,
  SiTypeorm,
  SiTypescript,
} from 'react-icons/si';

interface IconEntry {
  Icon: ComponentType<{ size?: number; color?: string; className?: string }>;
  color: string;
}

const techIconMap: Record<string, IconEntry> = {
  NestJS: { Icon: SiNestjs, color: '#E0234E' },
  'Spring Boot': { Icon: SiSpringboot, color: '#6DB33F' },
  FastAPI: { Icon: SiFastapi, color: '#009688' },
  'REST APIs': { Icon: Globe, color: '#38BDF8' },
  'JWT / RBAC': { Icon: SiJsonwebtokens, color: '#FB015B' },
  SSE: { Icon: Radio, color: '#F59E0B' },
  'Socket.IO': { Icon: SiSocketdotio, color: '#F8FAFC' },

  PostgreSQL: { Icon: SiPostgresql, color: '#4B8BF5' },
  MySQL: { Icon: SiMysql, color: '#4B8BB8' },
  Redis: { Icon: SiRedis, color: '#FF4438' },
  TypeORM: { Icon: SiTypeorm, color: '#FE0803' },
  'Spring Data JPA': { Icon: SiSpring, color: '#6DB33F' },
  Hibernate: { Icon: SiHibernate, color: '#CBB97A' },

  React: { Icon: SiReact, color: '#61DAFB' },
  'Next.js': { Icon: SiNextdotjs, color: '#F8FAFC' },
  'React Native': { Icon: SiReact, color: '#61DAFB' },
  Flutter: { Icon: SiFlutter, color: '#54C5F8' },
  HTML: { Icon: SiHtml5, color: '#E34F26' },
  CSS: { Icon: SiCss, color: '#38BDF8' },

  MQTT: { Icon: SiMqtt, color: '#C084FC' },
  'MQTT / IoT': { Icon: SiMqtt, color: '#C084FC' },
  EMQX: { Icon: Server, color: '#10D4B0' },
  ESP32: { Icon: SiEspressif, color: '#E7352C' },
  STM32: { Icon: SiStmicroelectronics, color: '#38BDF8' },
  UART: { Icon: Cable, color: '#F59E0B' },
  'I²C': { Icon: Cpu, color: '#34D399' },

  Java: { Icon: FaJava, color: '#F89820' },
  TypeScript: { Icon: SiTypescript, color: '#3178C6' },
  JavaScript: { Icon: SiJavascript, color: '#F7DF1E' },
  Python: { Icon: SiPython, color: '#4B8BBE' },
  'C++': { Icon: SiCplusplus, color: '#659AD2' },
  SQL: { Icon: Database, color: '#38BDF8' },

  Docker: { Icon: SiDocker, color: '#2496ED' },
  'Docker Compose': { Icon: SiDocker, color: '#0DB7ED' },
  Nginx: { Icon: SiNginx, color: '#22C55E' },
  Linux: { Icon: SiLinux, color: '#FCC624' },
  'AWS EC2': { Icon: FaAws, color: '#FF9900' },
  Git: { Icon: SiGit, color: '#F05032' },
};

export function TechIcon({ name, size = 14 }: { name: string; size?: number }) {
  const entry = techIconMap[name];
  if (!entry) return null;
  const { Icon, color } = entry;
  return (
    <span className="tech-brand-icon" style={{ color }} aria-hidden="true">
      <Icon size={size} color={color} />
    </span>
  );
}
