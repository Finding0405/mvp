import { googleLogo } from "@assets/images";
import { CommonImage } from "@components/images";
import { colors, fontSizes } from "@styles/theme";
import React from "react";
import { StyleSheet, TouchableOpacity } from "react-native";
import { Text } from "react-native-elements";

interface IProps {
  count: string;
  onPress?: () => void;
}

const CommentCount = (props: IProps) => {
  const { count, onPress } = props;

  return (
    <TouchableOpacity style={styles.mainView} onPress={onPress}>
      <CommonImage source={googleLogo} style={styles.imgStyle} />
      <Text style={styles.countStyle}>{count}</Text>
    </TouchableOpacity>
  );
};

export default CommentCount;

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
