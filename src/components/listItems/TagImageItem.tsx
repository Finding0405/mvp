import { CommonImage } from "@components/images";
import { Input1 } from "@components/texts";
import { colors } from "@styles/colors";
import { fontSizes } from "@styles/theme";
import { viewport } from "@styles/viewport";
import React from "react";
import { StyleSheet, TouchableOpacity } from "react-native";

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
const TagImageItem = (props: IProps) => {
  const { item, index, onTagClick } = props;
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onTagClick(index)}
    >
      <CommonImage
        style={[
          styles.imageView,
          {
            borderColor: item.isSelected ? colors.rizeBlue : "transparent",
          },
        ]}
        source={{ uri: item.image }}
      />

      <Input1
        style={[
          styles.tagView,
          { color: item.isSelected ? colors.rizeBlue : colors.almostBlack },
        ]}
      >
        {item.tag}
      </Input1>
    </TouchableOpacity>
  );
};
export default TagImageItem;
const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    marginRight: viewport.width * 0.05,
  },
  mainView: { flexDirection: "row" },
  imageView: {
    width: viewport.width * 0.22,
    height: viewport.width * 0.22,
    borderRadius: (viewport.width * 0.22) / 2,
    borderWidth: 2,
  },
  columnView: {
    flexDirection: "column",
    paddingHorizontal: viewport.width * 0.03,
  },
  tagView: {
    fontFamily: "OpenSans",
    fontSize: fontSizes.f5,
    fontWeight: "300",
    fontStyle: "normal",
    letterSpacing: 0.35,

    paddingTop: 5,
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
