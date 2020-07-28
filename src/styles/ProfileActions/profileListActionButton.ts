import { StyleSheet } from 'react-native';
import { colors } from '@styles/colors';
import { viewport } from '@styles/viewport';

const SCREEN_WIDTH = viewport.width;
export const ProfileListActionButton = StyleSheet.create({
  buttonContainer: {
    width: SCREEN_WIDTH * 0.25,
    height: SCREEN_WIDTH * 0.09,
    borderColor: colors.accent,
    borderWidth: 1,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 13,
    color: colors.accent,
    fontFamily: 'OpenSans-Semibold',
  },
  pendingButtonText: {
    fontSize: 13,
    color: colors.borderGray,
    fontFamily: 'OpenSans-SemiboldItalic',
  },
});
