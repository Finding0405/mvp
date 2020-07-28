import { StyleSheet } from 'react-native';
import { colors } from './colors';

export const grid = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  containerStretch: {
    flex: 1,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  separator: {
    height: 1,
    backgroundColor: '#CED0CE',
  },
  heading: {
    paddingHorizontal: 15,
    paddingTop: 30,
    paddingBottom: 18,
    alignSelf: 'flex-start',
    color: 'black',
    fontWeight: '500',
    fontSize: 24,
  },
});
