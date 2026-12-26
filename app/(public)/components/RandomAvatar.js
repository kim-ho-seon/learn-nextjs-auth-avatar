'use client';

import Avatar from '@/components/Avatar';
import { useRandomAvatar } from './RandomAvatarProvider';

export default function RandomAvatar({ className }) {
  const avatar = useRandomAvatar();
  return <Avatar className={className} withBorder value={avatar} />;
}
