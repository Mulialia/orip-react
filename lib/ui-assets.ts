import heroRally from '@/src/assets/images/hero_kenya_civic_rally_1797026635392.jpg';
import jamesMwangi from '@/src/assets/images/aspirant_james_mwangi_1797026634013.jpg';
import aminaOkoth from '@/src/assets/images/aspirant_amina_okoth_1797026634026.jpg';
import peterOchieng from '@/src/assets/images/aspirant_peter_ochieng_1797026634213.jpg';
import nairobiSkyline from '@/src/assets/images/nairobi_skyline_civic_1797026635503.jpg';
import type { StaticImageData } from 'next/image';

export const UI_IMAGES: Record<'rally' | 'james' | 'amina' | 'peter' | 'skyline', StaticImageData> = {
  rally: heroRally,
  james: jamesMwangi,
  amina: aminaOkoth,
  peter: peterOchieng,
  skyline: nairobiSkyline,
};
