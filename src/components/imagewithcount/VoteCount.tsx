import { Input1 } from "@components/texts";
import { colors, fontSizes } from "@styles/theme";
import React from "react";
import { StyleSheet, TouchableOpacity } from "react-native";
import { Vote } from "@assets/images";

interface IProps {
  count: string;
  onPress?: () => void;
  textStyle?: object;
}

const VoteCount = (props: IProps) => {
  const { count, onPress, textStyle } = props;

  return (
    <TouchableOpacity style={styles.mainView} onPress={onPress}>
      <Vote width={16} height={16} />
      <Input1 style={[styles.countStyle, textStyle]}>{count}</Input1>
    </TouchableOpacity>
  );
};

export default VoteCount;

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
