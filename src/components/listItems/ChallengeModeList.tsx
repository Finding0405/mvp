import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";

import { viewport } from "@styles/viewport";
import { colors } from "@styles/colors";
import { color } from "react-native-reanimated";
import { fontSizes } from "@styles/theme";
/**
 * This component is used to display tag view.
 *
 * @auther Pooja Soni
 */

interface IProps {
  item: any;
  isSelected: boolean;
  onModeClick: (id) => void;
}
const ChallengeModeList = (props: IProps) => {
  const { item, onModeClick, isSelected } = props;
  return (
    <TouchableOpacity style={styles.mainView} onPress={() => onModeClick(item)}>
      <View style={styles.subView}>
        <Text
          style={[
            styles.titleView,
            {
              color: isSelected ? colors.rizeBlue : colors.black,
            },
          ]}
        >
          {item.title}
        </Text>
        <Text style={styles.msgView}>{item.message}</Text>
      </View>
      <View style={styles.dividerView}></View>
    </TouchableOpacity>
  );
};
export default ChallengeModeList;
const styles = StyleSheet.create({
  mainView: { paddingHorizontal: 10 },
  subView: { paddingVertical: 10 },
  tagContainer: { flexDirection: "row", justifyContent: "space-around" },
  titleView: {
    fontFamily: "OpenSans",
    fontSize: 16,
    fontWeight: "300",
    fontStyle: "normal",
    lineHeight: 22,
    letterSpacing: 0.35,
  },
  msgView: {
    fontFamily: "OpenSans",
    fontSize: 12,
    fontWeight: "300",
    fontStyle: "normal",
    letterSpacing: 0.27,
    color: colors.grey,
  },
  dividerView: {
    height: 2,
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: colors.gray,
  },
});
