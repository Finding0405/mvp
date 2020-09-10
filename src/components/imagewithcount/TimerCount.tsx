import React from "react";
import { Button, ButtonProps, Image, Text } from "react-native-elements";
import Icon from "react-native-vector-icons/FontAwesome";
import { StyleSheet, View, TouchableOpacity } from "react-native";
import { colors, viewport, fontSizes } from "@styles/theme";
import Timer from "@assets/img/timer.svg";
/**
 * @author Pooja Soni
 */
interface IProps {
  count: string;
  onPress?: () => void;
  textStyle?: object;
}

const TimerCount = (props: IProps) => {
  const { count, onPress, textStyle } = props;

  return (
    <TouchableOpacity style={styles.mainView} onPress={onPress}>
      {/* <Image source={googleLogo} style={{ width: 20, height: 20 }} /> */}
      <Timer />
      <Text style={[styles.countStyle, textStyle]}>{count}</Text>
    </TouchableOpacity>
  );
};

export default TimerCount;

export const styles = StyleSheet.create({
  mainView: {
    flexDirection: "row",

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
});
