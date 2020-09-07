import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

import { viewport } from "@styles/viewport";
import { colors } from "@styles/colors";
/**
 * This component is used to display comment view.
 *
 * @auther Pooja Soni
 */
interface IProps {
  item: any;
}
const CommentList = (props: IProps) => {
  const { item } = props;
  return (
    <View style={styles.mainView}>
      <Image
        defaultSource={require("../../assets/img/new/google.png")}
        style={styles.imageView}
        source={{ uri: item.profileImage }}
      />
      <View style={styles.columnView}>
        <Text style={styles.userView}>{item.userName}</Text>
        <Text style={styles.commentView}>{item.comment}</Text>
      </View>
    </View>
  );
};
export default CommentList;
const styles = StyleSheet.create({
  mainView: { flexDirection: "row" },
  imageView: { width: 40, height: 40, borderRadius: 20 },
  columnView: {
    flexDirection: "column",
    paddingHorizontal: viewport.width * 0.03,
  },
  userView: {
    fontSize: 12,
    fontWeight: "300",
    fontStyle: "normal",
    letterSpacing: 0.27,
    color: colors.black21,
  },
  commentView: {
    width: viewport.width * 0.7,
    fontSize: 12,
    fontWeight: "normal",
    fontStyle: "normal",
    lineHeight: 16,
    letterSpacing: 0.27,
    color: colors.almostBlack,
  },
});
