'use client';

import { useState } from 'react';
import { redirect } from 'next/navigation';
import Button from '@/components/Button';
import Avatar from '@/components/Avatar';
import { AvatarImageLabels } from '@/assets/avatar';
import AvatarSelector from '@/components/AvatarSelector';
import styles from './AvatarEditForm.module.css';

function AvatarProperties({
  avatar: { skin, hairType, hairColor, clothes, accessories },
}) {
  return (
    <div className={styles.avatarProperties}>
      <h2 className={styles.avatarPropertiesTitle}>적용된 속성들</h2>
      <div className={styles.properties}>
        <div className={styles.propertyName}>피부 색:</div>
        <div className={styles.propertyValue}>
          {AvatarImageLabels.skin[skin]}
        </div>
        <div className={styles.propertyName}>머리 종류:</div>
        <div className={styles.propertyValue}>
          {AvatarImageLabels.hairType[hairType]}
        </div>
        <div className={styles.propertyName}>머리 색:</div>
        <div className={styles.propertyValue}>
          {AvatarImageLabels.hairColor[hairColor]}
        </div>
        <div className={styles.propertyName}>옷:</div>
        <div className={styles.propertyValue}>
          {AvatarImageLabels.clothes[clothes]}
        </div>
        <div className={styles.propertyName}>액세서리:</div>
        <div className={styles.propertyValue}>
          {AvatarImageLabels.accessories[accessories]}
        </div>
      </div>
    </div>
  );
}

export function AvatarEditForm({ initialAvatar, onSubmit }) {
  const [avatar, setAvatar] = useState(initialAvatar);

  const handleSelectProperty = (key, value) => {
    setAvatar({
      ...avatar,
      [key]: value,
    });
  };

  const handleCancelClick = () => {
    redirect('/me');
  };

  return (
    <>
      <div className={styles.avatarEditFormMenu}>
        <Button appearance="minimal" onClick={handleCancelClick}>
          취소
        </Button>
        <Button onClick={() => onSubmit(avatar)}>저장하기</Button>
      </div>
      <div className={styles.preview}>
        <div className={styles.avatarContainer}>
          <AvatarProperties avatar={avatar} />
          <Avatar withBorder value={avatar} />
        </div>
      </div>
      <div className={styles.footer}>
        <AvatarSelector avatar={avatar} onSelect={handleSelectProperty} />
      </div>
    </>
  );
}
