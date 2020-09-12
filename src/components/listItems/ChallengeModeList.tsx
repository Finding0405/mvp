import { Input1 } from "@components/texts";
import { colors } from "@styles/colors";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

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
        <Input1
          style={[
            styles.titleView,
            {
              color: isSelected ? colors.rizeBlue : colors.black,
            },
          ]}
        >
          {item.title}
        </Input1>
        <Input1 style={styles.msgView}>{item.message}</Input1>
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
