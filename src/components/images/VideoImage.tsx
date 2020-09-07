import React from "react";
import { StyleSheet } from "react-native";
import { Image, ImageProps } from "react-native-elements";

interface IProps extends ImageProps {
  containerStyle?: Object;
}

export const VideoImage = (props: IProps) => {
  const { containerStyle, ...rest } = props;
  return (
    <Image
      {...rest}
      containerStyle={{...styles.defaultContainerStyle, ...containerStyle}}
    />
  );
};

export const styles = StyleSheet.create({
  defaultContainerStyle: {
    borderRadius: 10,
    width: 87,
    height: 140,
  },
});
