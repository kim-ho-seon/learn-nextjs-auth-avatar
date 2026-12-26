import Image from 'next/image';
import Button from '@/components/Button';
import HorizontalRule from '@/components/HorizontalRule';
import Link from '@/components/Link';
import googleImage from '@/assets/google.svg';
import RegisterForm from './components/RegisterForm';
import styles from './page.module.css';

export const metadata = {
  title: '회원가입 - avatr',
};

export default async function RegisterPage() {
  return (
    <>
      <h1 className={styles.heading}>회원가입</h1>
      <Button
        className={styles.googleButton}
        type="button"
        appearance="secondary"
        as={Link}
        href="#"
      >
        <Image src={googleImage} alt="Google" width={24} height={24} />
        구글로 시작하기
      </Button>
      <HorizontalRule className={styles.horizontalRule}>또는</HorizontalRule>
      <RegisterForm />
      <div className={styles.footer}>
        이미 회원이신가요? <Link href="/login">로그인하기</Link>
      </div>
    </>
  );
}
