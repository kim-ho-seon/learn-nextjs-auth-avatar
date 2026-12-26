'use client';

import { createContext, useContext } from 'react';
import useRandomAvatarAnimation from '@/hooks/useRandomAvatarAnimation';

const RandomAvatarContext = createContext({
  skin: 'tone100',
  hairType: 'short1',
  hairColor: 'black',
  clothes: 'tshirtBasic',
  accessories: 'none',
});

export function RandomAvatarProvider({ children }) {
  const avatar = useRandomAvatarAnimation();

  return (
    <RandomAvatarContext.Provider value={avatar}>
      {children}
    </RandomAvatarContext.Provider>
  );
}

export function useRandomAvatar() {
  return useContext(RandomAvatarContext);
}
