import { notFound } from 'next/navigation';
import { updateAvatar } from '@/app/(member)/me/actions';
import { fetchMyAvatar } from '@/app/data';
import { AvatarEditForm } from './components/AvatarEditForm';
import styles from './page.module.css';

export const metadata = {
  title: '아바타 수정하기 - avatr',
};

export default async function Page() {
  const avatar = await fetchMyAvatar();

  if (!avatar) {
    return notFound();
  }

  return (
    <>
      <div className={styles.container}>
        <AvatarEditForm initialAvatar={avatar} onSubmit={updateAvatar} />
      </div>
    </>
  );
}
