import React from "react";

import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { colors } from "@styles/colors";
interface IProps {
  title: string;
  titleStyle?: object;
  onPress?: () => void;
}
export const SettingsRow = (props: IProps) => {
  const { title, titleStyle, onPress } = props;
  return (
    <TouchableOpacity style={styles.rowView} onPress={() => onPress}>
      <Text style={[styles.defaultTitleStyle, titleStyle]}>{title}</Text>
      {title != "ABOUT" && title != "SUPPORT" ? (
        <Image
          style={{ width: 15, height: 15 }}
          source={require("../../assets/img/right-arrow.png")}
        />
      ) : (
        <View />
      )}
    </TouchableOpacity>
  );
};
const styles = StyleSheet.create({
  defaultTitleStyle: {
    fontSize: 16,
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
});
