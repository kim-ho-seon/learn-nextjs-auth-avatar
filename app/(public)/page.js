import Image from 'next/image';
import avatarPlaceholderImage from '@/assets/avatar-placeholder.svg';
import { RandomAvatarProvider } from './components/RandomAvatarProvider';
import RandomAvatarSelector from './components/RandomAvatarSelector';
import RandomAvatar from './components/RandomAvatar';
import styles from './page.module.css';

export const metadata = {
  title: 'avatr',
  description: '1분 만에 만들어보고, 친구들과 공유해봐요!',
};

async function HomePage() {
  return (
    <RandomAvatarProvider>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.heading}>나만의 아바타를 만들어봐요.</h1>
          <p className={styles.description}>
            1분 만에 만들어보고, 친구들과 공유해봐요!
          </p>
        </header>
        <div className={styles.preview}>
          <Image
            className={styles.avatarPlaceholder}
            src={avatarPlaceholderImage}
            alt="아바타 플레이스홀더"
            width={100}
            height={100}
          />
          <Image
            className={styles.avatarPlaceholder}
            src={avatarPlaceholderImage}
            alt="아바타 플레이스홀더"
            width={100}
            height={100}
          />
          <Image
            className={styles.avatarPlaceholder}
            src={avatarPlaceholderImage}
            alt="아바타 플레이스홀더"
            width={100}
            height={100}
          />
          <RandomAvatar className={styles.avatar} />
          <Image
            className={styles.avatarPlaceholder}
            src={avatarPlaceholderImage}
            alt="아바타 플레이스홀더"
            width={100}
            height={100}
          />
          <Image
            className={styles.avatarPlaceholder}
            src={avatarPlaceholderImage}
            alt="아바타 플레이스홀더"
            width={100}
            height={100}
          />
          <Image
            className={styles.avatarPlaceholder}
            src={avatarPlaceholderImage}
            alt="아바타 플레이스홀더"
            width={100}
            height={100}
          />
        </div>
        <div className={styles.footer}>
          <RandomAvatarSelector />
        </div>
      </div>
    </RandomAvatarProvider>
  );
}

export default HomePage;
