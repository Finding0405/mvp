import { googleLogo } from "@assets/images";
import { CommonImage } from "@components/images";
import { Input1 } from "@components/texts";
import { colors, fontSizes } from "@styles/theme";
import React from "react";
import { StyleSheet, TouchableOpacity } from "react-native";

interface IProps {
  count: string;
  onPress?: () => void;
  textStyle?: object;
}

const PlayCount = (props: IProps) => {
  const { count, onPress, textStyle } = props;

  return (
    <TouchableOpacity style={styles.mainView} onPress={onPress}>
      <CommonImage source={googleLogo} style={styles.imgStyle} />
      <Input1 style={[styles.countStyle, textStyle]}>{count}</Input1>
    </TouchableOpacity>
  );
};

export default PlayCount;

export const styles = StyleSheet.create({
  mainView: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  countStyle: {
    fontFamily: "OpenSans",
    fontSize: fontSizes.f5,
    fontWeight: "normal",
    fontStyle: "normal",
    color: colors.white,
    marginLeft: 5,
  },
  imgStyle: { width: 20, height: 20 },
});
