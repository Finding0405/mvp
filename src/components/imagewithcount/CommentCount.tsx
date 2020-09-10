import React from "react";
import { Button, ButtonProps, Image, Text } from "react-native-elements";
import Icon from "react-native-vector-icons/FontAwesome";
import { StyleSheet, View, TouchableOpacity } from "react-native";
import { colors, viewport, fontSizes } from "@styles/theme";
import Comment from "@assets/img/comment.svg";
import { color } from "react-native-reanimated";

interface IProps {
  count: string;
  onPress?: () => void;
  textStyle?: object;
}

const CommentCount = (props: IProps) => {
  const { count, onPress, textStyle } = props;

  return (
    <TouchableOpacity style={styles.mainView} onPress={onPress}>
      {/* <Image source={googleLogo} style={{ width: 20, height: 20 }} /> */}
      <Comment fill={{ color: colors.grey }} />
      <Text style={[styles.countStyle, textStyle]}>{count}</Text>
    </TouchableOpacity>
  );
};

export default CommentCount;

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
