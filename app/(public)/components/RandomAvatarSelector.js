'use client';

import AvatarSelector from '@/components/AvatarSelector';
import { useRandomAvatar } from './RandomAvatarProvider';

export default function RandomAvatarSelector() {
  const avatar = useRandomAvatar();
  return <AvatarSelector avatar={avatar} onSelect={() => {}} />;
}
