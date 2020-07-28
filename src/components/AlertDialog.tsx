import { Platform, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import PrimaryButton from '@components/form/PrimaryButton';
import { viewport } from '@styles/viewport';
import { colors } from '@styles/colors';
import { font } from '@styles/fonts/font';

const SCREEN_WIDTH = viewport.width;
const SCREEN_HEIGHT = viewport.height;

interface IButton {
  text: string;
  style?: any;
  onClick: () => void;
}

interface IProps {
  visibility: boolean;
  title: string;
  message: string;
  positiveButton?: IButton;
  negativeButton?: IButton;
}

export const AlertDialog = (props: IProps) => {
  const {visibility, positiveButton, negativeButton, title, message} = props;

  if ( !visibility ) {
    return null;
  }

  return (
    <View style={styles.mainContainer}>
      <View style={styles.alertMainView}>
        <Text style={styles.alertTitle}>{title}</Text>
        <Text style={styles.alertMessage}>{message}</Text>
        <View style={styles.buttonsView}>
          {getButton(positiveButton)}
          {getButton(negativeButton)}
        </View>
      </View>
    </View>
  );
};

const getButton = (button: IButton | undefined) => {
  return button && (
    <PrimaryButton
      customStyles={button.style ?
        {...styles.buttonStyle, ...button.style} : styles.buttonStyle}
      onPress={button.onClick}
      title={button.text}
    />
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    top: 0,
    zIndex: 2,
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  alertMainView: {
    alignItems: 'center',
    backgroundColor: colors.white,
    width: SCREEN_WIDTH * 0.9,
    marginHorizontal: SCREEN_WIDTH * 0.05,
    justifyContent: 'space-evenly',
    paddingHorizontal: SCREEN_WIDTH * 0.03,
    paddingVertical: SCREEN_HEIGHT * 0.03,
  },
  alertTitle: {
    fontSize: 22,
    color: colors.trueBlack,
    textAlign: 'center',
    fontFamily: 'OpenSans-Bold',
  },
  alertMessage: {
    fontSize: 16,
    color: colors.grey6,
    textAlign: 'center',
    marginVertical: SCREEN_HEIGHT * 0.02,
    fontFamily: font.OpenSans,
  },
  buttonStyle: {
    width: SCREEN_WIDTH * 0.2,
    height: SCREEN_HEIGHT * 0.06,
    marginHorizontal: SCREEN_WIDTH * 0.05,
  },
  buttonsView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  textStyle: {
    color: colors.accent,
    textAlign: 'center',
    fontSize: 18,
    fontFamily: 'OpenSans-Semibold',
  },
});
