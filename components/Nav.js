import { Suspense } from 'react';
import Image from 'next/image';
import Button from '@/components/Button';
import Link from '@/components/Link';
import Avatar from '@/components/Avatar';
import logoImage from '@/assets/logo.svg';
import { logout } from '@/app/actions';
import { fetchMe, fetchMyAvatar } from '@/app/data';
import styles from './Nav.module.css';

function GuestMenu() {
  return (
    <>
      <Button
        className={styles.button}
        as={Link}
        appearance="minimal"
        href="/login"
      >
        로그인
      </Button>
      <Button className={styles.button} as={Link} href="/register">
        회원가입
      </Button>
    </>
  );
}

function UserMenu({ user, avatar }) {
  return (
    <>
      <Link className={styles.userLink} href="/me">
        {user.name}
        <div className={styles.avatarContainer}>
          <Avatar className={styles.avatar} value={avatar} />
        </div>
      </Link>
      <div className={styles.divider} />
      <form action={logout}>
        <Button className={styles.button} appearance="secondary" type="submit">
          로그아웃
        </Button>
      </form>
    </>
  );
}

async function AuthMenu() {
  const user = await fetchMe();
  const avatar = await fetchMyAvatar();
  const isAuthenticated = !!user;

  return (
    <div className={styles.authMenu}>
      {isAuthenticated ? (
        <UserMenu user={user} avatar={avatar} />
      ) : (
        <GuestMenu />
      )}
    </div>
  );
}

export default function Nav() {
  return (
    <header className={styles.container}>
      <nav className={styles.nav}>
        <Link href="/">
          <Image
            className={styles.logo}
            src={logoImage.src}
            alt="logo"
            width={82}
            height={20}
          />
        </Link>
        <Suspense fallback={<GuestMenu />}>
          <AuthMenu />
        </Suspense>
      </nav>
    </header>
  );
}
