import { CommonImage } from "@components/images";
import { Input1 } from "@components/texts";
import { colors } from "@styles/colors";
import { fontSizes } from "@styles/theme";
import { viewport } from "@styles/viewport";
import React from "react";
import { StyleSheet, View } from "react-native";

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
      <CommonImage
        style={styles.imageView}
        source={{ uri: item.profileImage }}
      />
      <View style={styles.columnView}>
        <Input1 style={styles.userView}>{item.userName}</Input1>
        <Input1 style={styles.commentView}>{item.comment}</Input1>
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
    fontSize: fontSizes.f3,
    fontWeight: "300",
    fontStyle: "normal",
    letterSpacing: 0.27,
    color: colors.black21,
  },
  commentView: {
    width: viewport.width * 0.7,
    fontSize: fontSizes.f3,
    fontWeight: "normal",
    fontStyle: "normal",
    lineHeight: 16,
    letterSpacing: 0.27,
    color: colors.almostBlack,
  },
});
