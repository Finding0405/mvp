import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors, viewport } from "@styles/theme";
import { SmallText1Black } from "@components/texts";

const otpPinCount = 6;

interface IProps {
  containerStyle?: object;
  lineStyle?: object;
  textStyle?: object;
}

export const TextBreakSeperator = (props: IProps) => {
  const { containerStyle, textStyle, lineStyle } = props;
  return (
    <View
      style={[styles.defaultContainerStyle, containerStyle]}
    >
      <View style={[styles.defaultLineStyle, lineStyle]}
            />
      <SmallText1Black style={[styles.defaultTextStyle, textStyle]}>OR</SmallText1Black>
      <View style={[styles.defaultLineStyle, lineStyle]}
            />
    </View>
  );
};

const styles = StyleSheet.create({
  defaultContainerStyle: {
    width: viewport.width*0.922,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    marginTop: 32,
    marginBottom: 24,
  },
  defaultLineStyle: {
    flex:1,
    height: 2,
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: colors.nblack.almostBlack,
  },
  defaultTextStyle: {
      marginLeft: 6,
      marginRight: 6,
  },
});
