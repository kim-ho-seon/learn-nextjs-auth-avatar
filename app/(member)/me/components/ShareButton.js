'use client';

import Image from 'next/image';
import Button from '@/components/Button';
import shareImage from '@/assets/share.svg';
import styles from './Button.module.css';

export default function ShareButton({ userId }) {
  const handleShareClick = async () => {
    const url = `${window.location.origin}/users/${userId}`;
    await navigator.clipboard.writeText(url);
    alert('공유 링크를 복사했어요.');
  };

  return (
    <Button
      className={styles.button}
      appearance="secondary"
      onClick={handleShareClick}
    >
      <Image src={shareImage.src} alt="공유" width={24} height={24} />
      공유하기
    </Button>
  );
}
