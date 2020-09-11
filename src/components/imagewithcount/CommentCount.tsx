import Comment from "@assets/img/comment.svg";
import { Input1 } from "@components/texts";
import { colors, fontSizes } from "@styles/theme";
import React from "react";
import { StyleSheet, TouchableOpacity } from "react-native";

interface IProps {
  count: string;
  onPress?: () => void;
  textStyle?: object;
}

const CommentCount = (props: IProps) => {
  const { count, onPress, textStyle } = props;

  return (
    <TouchableOpacity style={styles.mainView} onPress={onPress}>
     <Comment fill={{ color: colors.grey }} />
      <Input1 style={[styles.countStyle, textStyle]}>{count}</Input1>
      </TouchableOpacity>
      )
}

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
