import { profileConfig, type Lang } from '@/data/portfolio';

interface AboutProfileCardProps {
  lang: Lang;
}

export function AboutProfileCard({ lang }: AboutProfileCardProps) {
  return (
    <aside className="about-profile-card">
      <img
        className="about-portrait-img"
        src={`${import.meta.env.BASE_URL}${profileConfig.aboutAvatarPath}`}
        alt={
          lang === 'vi'
            ? `Ảnh giới thiệu của ${profileConfig.fullName.vi}`
            : `About portrait of ${profileConfig.fullName.en}`
        }
        data-testid="img-profile-avatar"
      />
    </aside>
  );
}
