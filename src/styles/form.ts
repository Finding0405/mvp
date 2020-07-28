import { StyleSheet } from 'react-native';
import { colors } from './colors';

export const form = StyleSheet.create({
  input: {
    fontSize: 18,
    height: 40,
    marginTop: 15,
  },
  formError: {
    textAlign: 'center',
    width: '100%',
    color: colors.red,
    fontSize: 16,
    fontWeight: '500',
    marginVertical: 5,
  },
  fieldError: {
    color: colors.red,
    fontSize: 14,
  },
  buttonContainer: {
    marginTop: 30,
    backgroundColor: colors.black,
    alignItems: 'center',
    padding: 10,
  },
  button: {
    color: colors.white,
    fontSize: 14,
  },
  disabled: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
});
