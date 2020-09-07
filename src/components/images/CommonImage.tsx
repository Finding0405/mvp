import React from "react";
import { StyleSheet } from "react-native";
import { Image, ImageProps } from "react-native-elements";

interface IProps extends ImageProps {
  containerStyle?: Object;
}

export const CommonImage  = (props: IProps) => {
  const { containerStyle, ...rest } = props;

  return (
    <Image
        {...rest}
        containerStyle={{...styles.defaultContainerStyle, ...containerStyle}}
    />
  );
};


export const styles = StyleSheet.create({
  defaultContainerStyle: {},
});
