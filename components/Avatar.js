import { AvatarImages } from '@/assets/avatar';
import avatarBorderImage from '@/assets/avatar-border.svg';
import styles from './Avatar.module.css';

function Avatar({ className = '', value, withBorder = false }) {
  if (!value) {
    return <div className={className || styles.avatar}></div>;
  }

  const { hairType, hairColor, accessories, skin, clothes } = value;
  const backgroundImage = `
    ${withBorder ? `url("${avatarBorderImage.src}"),` : ''}
    url("${AvatarImages.accessories[accessories].src}"),
    url("${AvatarImages.hair[hairType][hairColor].src}"),
    url("${AvatarImages.clothes[clothes].src}"),
    url("${AvatarImages.skin[skin].src}")
  `;

  const backgroundSize = `
    ${withBorder ? `100%,` : ''}
    100%,
    100%,
    100%,
    100%
  `;

  const backgroundPosition = `
  ${withBorder ? `center center,` : ''}
    center center,
    center center,
    center center,
    center center
  `;

  return (
    <div
      className={className || styles.avatar}
      style={{
        backgroundRepeat: 'no-repeat',
        backgroundImage,
        backgroundSize,
        backgroundPosition,
      }}
    ></div>
  );
}

export default Avatar;
