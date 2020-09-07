import React from "react";
import { StyleSheet, View } from "react-native";
import ModalSelector from "react-native-modal-selector";
import { colors } from "@styles/colors";

import { fontSizes, spaces } from "@styles/theme";
/**
 * moreExpand popup
 *
 * @author Pooja Soni
 *
 */
interface IOptions {
  key: number;
  label: string;
  onPressHandler: () => void;
}
interface IProps1 {
  data: IOptions[];
  children: any;
}

const ChallengePicker = (props: IProps1) => {
  const { data, children } = props;

  return (
    <View>
      <ModalSelector
        data={data}
        supportedOrientations={["landscape"]}
        scrollViewAccessibilityLabel={"Scrollable options"}
        cancelButtonAccessibilityLabel={"Cancel Button"}
        cancelText={"Cancel"}
        optionContainerStyle={{
          backgroundColor: colors.white,
          borderRadius: 5,
        }}
        cancelContainerStyle={{
          backgroundColor: colors.white,
          borderRadius: 5,
        }}
        optionTextStyle={styles.optionTextStyle}
        cancelTextStyle={styles.cancelTextStyle}
        onChange={(option) => {
          option.onPressHandler();
        }}
      >
        {children}
      </ModalSelector>
    </View>
  );
};

export default ChallengePicker;
const styles = StyleSheet.create({
  optionTextStyle: {
    fontFamily: "OpenSans",
    fontSize: fontSizes.f5,
    fontWeight: "normal",
    fontStyle: "normal",
    letterSpacing: 0.35,
    textAlign: "center",
    paddingVertical: 5,
    color: colors.almostBlack,
  },

  cancelTextStyle: {
    paddingVertical: 10,
    fontFamily: "OpenSans",
    fontSize: fontSizes.f5,
    fontWeight: "normal",
    fontStyle: "normal",
    letterSpacing: 0.35,
    textAlign: "center",
    color: colors.coral,
  },
});
