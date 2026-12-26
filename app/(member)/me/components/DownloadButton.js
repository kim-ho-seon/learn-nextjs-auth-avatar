'use client';

import Image from 'next/image';
import Button from '@/components/Button';
import downloadImage from '@/assets/download.svg';
import downloadAvatar from '@/lib/downloadAvatar';
import styles from './Button.module.css';

export default function DownloadButton({ avatar, userName }) {
  const handleDownloadClick = () => {
    downloadAvatar(avatar, userName);
  };

  return (
    <Button className={styles.button} onClick={handleDownloadClick}>
      <Image src={downloadImage} alt="다운로드" />
      다운받기
    </Button>
  );
}
