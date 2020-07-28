import { viewport } from '@styles/viewport';
import { theme } from '@styles/theme';
import { StyleSheet } from 'react-native';

export const studentEntrepreneur = StyleSheet.create({
  graduationCapStyles: {
    height: viewport.width * 0.06,
    width: viewport.width * 0.06,
    borderRadius: (viewport.width * 0.06) / 2,
    borderWidth: 0.5,
    position: 'absolute',
    bottom: -5,
    right: -2,
    elevation: 2,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: theme.colors.greyThree,
    backgroundColor: theme.colors.white,
  },
  graduationCapIcon: {
    color: theme.colors.accent,
  },
});
