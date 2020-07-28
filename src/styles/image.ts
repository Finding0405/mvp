import { StyleSheet } from 'react-native';
import { viewport } from './viewport';
import { colors } from './colors';

export const imageStyle = StyleSheet.create({
  profileImgContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 80,
    width: 80,
    borderRadius: 40,
  },
  profileImg: {
    height: viewport.width * 0.16,
    width: viewport.width * 0.16,
    borderRadius: (viewport.width * 0.16) / 2,
    borderWidth: 0.5,
    borderColor: colors.warmGrey,
  },
});
