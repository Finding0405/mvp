import React from 'react';
import {StyleSheet, Text, TouchableOpacity} from 'react-native';
import { viewport, colors } from '@styles/theme';
import SwitchSelector from "react-native-switch-selector";
import { googleLogo } from '@assets/images';

interface IProps {
    onChange:(value)=>any
}

export default function Switch(props: IProps): React.ReactElement {
  const {onChange} = props;

  return (
  <SwitchSelector
    initial={0}
    onPress={onChange}
    textColor={colors.purple} //'#7a44cf'
    selectedColor={colors.rizeBlue}
    buttonColor={colors.rizeBlue}
    borderColor={colors.rizeBlue}
    height={20}
    style={{width:70,height:10}}
    imageStyle={{width:10,height:10}}
    hasPadding
    options={[
      { label: "", value: "single", imageIcon: googleLogo }, //images.feminino = require('./path_to/assets/img/feminino.png')
      { label: "", value: "list", imageIcon:googleLogo } //images.masculino = require('./path_to/assets/img/masculino.png')
    ]}
  />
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
