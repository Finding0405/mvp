import { colors, viewport } from "@styles/theme";
import React from "react";
import { StyleSheet, Text, TouchableWithoutFeedback, View } from "react-native";
import { InputProps } from "react-native-elements";
/**
 * clickable text input component
 *
 * @author Pooja Soni
 */
interface IProps extends InputProps {
  inputLabel?: string;

  onClick?: () => void;
}

const ClickableTextInput = (props: IProps) => {
  const { inputLabel, onClick, ...rest } = props;

  return (
    <TouchableWithoutFeedback onPress={onClick}>
      <View>
        <Text style={styles.defaultInputStyle}>{inputLabel}</Text>
        <View style={styles.defaultInputContainerStyle} />
      </View>
    </TouchableWithoutFeedback>
  );
};

export default ClickableTextInput;

const styles = StyleSheet.create({
  defaultContainerStyle: {
    display: "flex",
    flexDirection: "column",
    width: viewport.width * 0.93,
    backgroundColor: colors.nWhite.white,

    paddingLeft: 0,
    paddingRight: 0,
  },

  defaultInputContainerStyle: {
    borderStyle: "solid",
    borderBottomWidth: 1,
    borderColor: colors.ngray.Gray,
    marginTop: 10,
    width: viewport.width * 0.922,
  },

  defaultInputStyle: {
    fontFamily: "OpenSans",
    fontSize: 16,
    fontWeight: "300",
    fontStyle: "normal",
    letterSpacing: 0.35,
    color: colors.grey,
  },

  defaultErrorStyle: {
    height: 0,
    padding: 0,
    margin: 0,
  },
});
