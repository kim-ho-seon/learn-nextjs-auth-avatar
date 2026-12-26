import { notFound } from 'next/navigation';
import Card from '@/components/Card';
import Avatar from '@/components/Avatar';
import { fetchUser, fetchUserAvatar } from './data';
import styles from './page.module.css';

export async function generateMetadata({ params }) {
  const { userId } = await params;
  const user = await fetchUser(userId);

  if (!user) {
    return {};
  }

  return {
    title: `${user.name}님의 아바타 - avatr`,
  };
}

export default async function Page({ params }) {
  const { userId } = await params;

  const user = await fetchUser(userId);
  const avatar = await fetchUserAvatar(userId);
  if (!user || !avatar) {
    return notFound();
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>{user.name}님의 아바타</header>
      <div className={styles.avatarContainer}>
        <Avatar className={styles.avatar} value={avatar} />
      </div>
      <Card className={styles.profile}>
        <div className={styles.label}>이름</div>
        <div className={styles.name}>{user.name}</div>
        <div className={styles.label}>이메일</div>
        <div className={styles.email}>{user.email}</div>
      </Card>
    </div>
  );
}
