import React from 'react';
import {StyleSheet, Text, TouchableOpacity} from 'react-native';
import { viewport, colors } from '@styles/theme';
import SwitchSelector from "react-native-switch-selector";
import { googleLogo } from '@assets/images';

interface IProps {
    height?:number
    onChange:(value)=>any
}

export default function Switch(props: IProps): React.ReactElement {
  const {onChange,height=20} = props;

  const onValueChange=(value)=>{
       if(value === 'true'){
        onChange(true)
       }else{
        onChange(false)
       }
  }

  return (
  <SwitchSelector
    initial={0}
    onPress={onValueChange}
    textColor={colors.purple} //'#7a44cf'
    selectedColor={colors.rizeBlue}
    buttonColor={colors.rizeBlue}
    borderColor={colors.rizeBlue}
    height={height}
    style={styles.containerStyle}
    imageStyle={styles.imageStyle}
    hasPadding
    options={[
      { label: "", value: "true", imageIcon: googleLogo }, //images.feminino = require('./path_to/assets/img/feminino.png')
      { label: "", value: "false", imageIcon:googleLogo } //images.masculino = require('./path_to/assets/img/masculino.png')
    ]}
  />
  );
}

const styles = StyleSheet.create({
    containerStyle: {width:70,height:10},
  imageStyle:{width:10,height:10}
});
