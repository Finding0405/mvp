import { rightArrow } from "@assets/images";
import { CommonImage } from "@components/images";
import { Input1 } from "@components/texts";
import { colors } from "@styles/colors";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { fontSizes } from "@styles/theme";

interface IProps {
  title: string;
  titleStyle?: object;
  onPress?: () => void;
}
export const SettingsRow = (props: IProps) => {
  const { title, titleStyle, onPress } = props;
  return (
    <TouchableOpacity style={styles.rowView} onPress={onPress}>
      <Input1 style={[styles.defaultTitleStyle, titleStyle]}>{title}</Input1>
      {title != "ABOUT" && title != "SUPPORT" ? (
        <CommonImage style={styles.arrowStyle} source={rightArrow} />
      ) : (
        <View />
      )}
    </TouchableOpacity>
  );
};
const styles = StyleSheet.create({
  defaultTitleStyle: {
    fontSize: fontSizes.f5,
    fontWeight: "300",
    fontStyle: "normal",
    lineHeight: 22,
    letterSpacing: 0.35,
    color: colors.black,
  },
  rowView: {
    flexDirection: "row",
    paddingVertical: 5,
    justifyContent: "space-between",
  },
  arrowStyle: { width: 15, height: 15 },
});
