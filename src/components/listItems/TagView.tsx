import { colors } from "@styles/colors";
import { fontSizes } from "@styles/theme";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

/**
 * This component is used to display tag view.
 *
 * @auther Pooja Soni
 */
interface ITag {
  id: number;
  tag: string;
  image: string;
  isSelected: boolean;
}
interface IProps {
  item: ITag;
  onTagRemoveClick: (item) => void;
}
const TagView = (props: IProps) => {
  const { item, onTagRemoveClick } = props;
  return (
    <View style={styles.mainView}>
      <View style={styles.tagContainer}>
        <Text style={styles.tagView}>#{item.tag}</Text>
        <TouchableOpacity onPress={() => onTagRemoveClick(item)}>
          <Text style={styles.closeIcon}>x</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
export default TagView;
const styles = StyleSheet.create({
  mainView: {
    borderColor: colors.tagColor,
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 5,
    justifyContent: "center",
    alignItems: "center",
  },

  tagContainer: { flexDirection: "row", justifyContent: "space-around" },
  tagView: {
    fontFamily: "OpenSans",
    fontSize: fontSizes.f5,
    fontWeight: "300",
    fontStyle: "normal",
    letterSpacing: 0.35,
    textAlign: "center",
    paddingRight: 5,
    color: colors.almostBlack,
  },
  closeIcon: {
    color: "red",
    alignSelf: "center",
  },
});
