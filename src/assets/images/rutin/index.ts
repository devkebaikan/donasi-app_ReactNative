import type {ImageSourcePropType} from 'react-native';

export const RUTIN_ASSETS: {
  aturJadwal: ImageSourcePropType;
  autoDebit: ImageSourcePropType;
  pahalaRutin: ImageSourcePropType;
  programDipilihkan: ImageSourcePropType;
  pilihSendiri: ImageSourcePropType;
  rutinSubuh: ImageSourcePropType;
  rutinJumat: ImageSourcePropType;
  ilustrasiSukses: ImageSourcePropType;
  ilustrasiPending: ImageSourcePropType;
  ilustrasiGagal: ImageSourcePropType;
} = {
  aturJadwal: require('./atur-jadwal.png'),
  autoDebit: require('./auto-debit.png'),
  pahalaRutin: require('./pahala-rutin.png'),
  programDipilihkan: require('./program-dipilihkan.png'),
  pilihSendiri: require('./pilih-sendiri.png'),
  rutinSubuh: require('./rutin-subuh.png'),
  rutinJumat: require('./rutin-jumat.png'),
  ilustrasiSukses: require('./ilustrasi/sukses.webp'),
  ilustrasiPending: require('./ilustrasi/pending.webp'),
  ilustrasiGagal: require('./ilustrasi/gagal.webp'),
};
