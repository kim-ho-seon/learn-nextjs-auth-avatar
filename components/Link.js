import NextLink from 'next/link';
import styles from './Link.module.css';

function Link({ className = '', appearance = 'primary', children, ...rest }) {
  return (
    <NextLink
      className={`${styles.link} ${styles[appearance]} ${className}`}
      {...rest}
    >
      {children}
    </NextLink>
  );
}

export default Link;
