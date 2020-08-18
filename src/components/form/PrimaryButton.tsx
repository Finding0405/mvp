import React from 'react';
import {StyleSheet, Text, TouchableOpacity} from 'react-native';
import { viewport, colors } from '@styles/theme';

interface IProps {
  title: string;
  onPress: () => void;
  customStyles?: {};
  textStyles?: {};
  disabled?: boolean;
}

export default function PrimaryButton(props: IProps): React.ReactElement {
  const {title, customStyles, onPress, textStyles, disabled} = props;

  return (
    <TouchableOpacity
      style={customStyles ? {...styles.container, ...customStyles} : styles.container}
      onPress={onPress}
      testID={`${title}-primary-button`}
      accessibilityLabel={`${title}-primary-button`}
      disabled={disabled}
    >
      <Text
        style={textStyles ? {...styles.textStyles, ...textStyles} : styles.textStyles}
        testID={`${title}-button-text`}
        accessibilityLabel={`${title}-button-text`}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: viewport.width * 0.84,
    height: viewport.width * 0.133,
    backgroundColor: colors.reddishOrange,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
  },
  textStyles: {
    fontFamily: 'OpenSans-Bold',
    fontSize: 15,
    lineHeight: 20,
    color: colors.white,
    textAlign: 'center',
  },
});
