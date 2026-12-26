import Image from 'next/image';
import HorizontalRule from '@/components/HorizontalRule';
import Link from '@/components/Link';
import Button from '@/components/Button';
import googleImage from '@/assets/google.svg';
import LoginForm from './components/LoginForm';
import styles from './page.module.css';

export async function generateMetadata() {
  return {
    title: '로그인 - avatr',
  };
}

async function LoginPage() {
  return (
    <>
      <h1 className={styles.heading}>로그인</h1>
      <LoginForm />
      <HorizontalRule className={styles.horizontalRule}>또는</HorizontalRule>
      <Button
        className={styles.googleButton}
        type="button"
        appearance="secondary"
        as={Link}
        href="#"
      >
        <Image src={googleImage.src} alt="Google" width={24} height={24} />
        구글로 시작하기
      </Button>
      <div className={styles.footer}>
        회원이 아니신가요? <Link href="/register">회원가입하기</Link>
      </div>
    </>
  );
}

export default LoginPage;
