import Image from 'next/image';
import Link from 'next/link';
import Label from '@/components/Label';
import Input from '@/components/Input';
import Button from '@/components/Button';
import { updateMe } from '@/app/(member)/me/actions';
import { fetchMe } from '@/app/data';
import leftAngleImage from '@/assets/left-angle.svg';
import styles from './page.module.css';

export const metadata = {
  title: '프로필 편집 - avatr',
};

export default async function SettingPage() {
  const user = await fetchMe();

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Link className={styles.backLink} href="/me">
          <Image
            className={styles.backLink}
            src={leftAngleImage.src}
            alt="뒤로가기"
            width={32}
            height={32}
          />
        </Link>
        <h1 className={styles.heading}>프로필 편집</h1>
      </div>
      <form action={updateMe}>
        <Label className={styles.label} htmlFor="name">
          이름
        </Label>
        <Input
          id="name"
          className={styles.input}
          name="name"
          type="text"
          placeholder="이름"
          defaultValue={user?.name}
        />
        <Label className={styles.label} htmlFor="email">
          이메일
        </Label>
        <Input
          id="email"
          className={styles.input}
          name="email"
          type="email"
          placeholder="이메일"
          defaultValue={user?.email}
        />
        <Button className={styles.button}>적용하기</Button>
      </form>
    </div>
  );
}
