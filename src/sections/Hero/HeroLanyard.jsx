import { useMemo } from 'react';
import Lanyard from './reactbits/Lanyard';
import { generateFrontCardImage, generateBackCardImage } from './cardImages';

function HeroLanyard() {
  const images = useMemo(() => {
    if (typeof window === 'undefined') return { front: null, back: null };
    return {
      front: generateFrontCardImage(),
      back: generateBackCardImage(),
    };
  }, []);

  return (
    <Lanyard
      position={[0, 0, 16]}
      gravity={[0, -40, 0]}
      fov={22}
      frontImage={images.front}
      backImage={images.back}
      imageFit="cover"
      lanyardWidth={1}
    />
  );
}

export default HeroLanyard;
