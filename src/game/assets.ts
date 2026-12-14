import menuBimoLalaMascot from '../assets/images/menu_bimo_lala_mascot_1797225550438.jpg';
import worldHutanCeria from '../assets/images/world_hutan_ceria_1797225550154.jpg';
import worldKerajaanAngka from '../assets/images/world_kerajaan_angka_1797225551351.jpg';
import worldDesaHuruf from '../assets/images/world_desa_huruf_1797225551781.jpg';
import worldLautPintar from '../assets/images/world_laut_pintar_1797225553152.jpg';

export const GAME_ASSETS = {
  splashFamilyDefault: '/assets/aistudio/file_00000000e2ac8211a864840f5145784f_790d00fa.png',
  menuHero: menuBimoLalaMascot,
  worlds: {
    hutan: worldHutanCeria,
    angka: worldKerajaanAngka,
    huruf: worldDesaHuruf,
    laut: worldLautPintar,
  },
} as const;
