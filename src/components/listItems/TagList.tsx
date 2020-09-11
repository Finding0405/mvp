import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";

import { viewport } from "@styles/viewport";
import { colors } from "@styles/colors";
import { color } from "react-native-reanimated";
import { CommonImage } from "@components/images";
/**
 * This component is used to display tag view.
 *
 * @auther Pooja Soni
 */
interface IProps {
  item: any;
  index?: number;
  onTagClick: (index) => void;
}
const TagList = (props: IProps) => {
  const { item, index, onTagClick } = props;
  return (
    <TouchableOpacity
      style={{ height: 100, alignItems: "center" }}
      onPress={() => onTagClick(index)}
    >
      <CommonImage
        defaultSource={require("../../assets/img/new/google.png")}
        style={[
          styles.imageView,
          {
            borderWidth: 2,
            borderColor: item.isSelected ? colors.rizeBlue : "transparent",
          },
        ]}
        source={{ uri: item.image }}
      />

      <Text
        style={[
          styles.tagView,
          { color: item.isSelected ? colors.rizeBlue : colors.almostBlack },
        ]}
      >
        {item.tag}
      </Text>
    </TouchableOpacity>
  );
};
export default TagList;
const styles = StyleSheet.create({
  mainView: { flexDirection: "row" },
  imageView: { width: 88, height: 88, borderRadius: 44 },
  columnView: {
    flexDirection: "column",
    paddingHorizontal: viewport.width * 0.03,
  },
  tagView: {
    fontFamily: "OpenSans",
    fontSize: 16,
    fontWeight: "300",
    fontStyle: "normal",
    letterSpacing: 0.35,
    textAlign: "center",
    paddingTop: 5,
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
