import { Platform } from 'react-native';

export const OpenSansFamily = (): string => Platform.OS === 'ios' ? 'OpenSans' : 'OpenSans-Regular';

export const font = {
  OpenSans: OpenSansFamily(),
};
