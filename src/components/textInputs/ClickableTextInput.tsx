import React, { useState } from "react";
import { Input, InputProps } from "react-native-elements";
import {
  StyleSheet,
  TouchableWithoutFeedback,
  TouchableOpacity,
  Text,
  View,
} from "react-native";
import { viewport, colors } from "@styles/theme";
import { Logger } from "@utils/Logger";

interface IProps extends InputProps {
  inputLabel?: string;
  inputStyle?: Object;
  placeholder?: string;

  inputConntainerStyle?: Object;
  containerStyle?: Object;

  errorStyle?: Object;
  isEditable?: boolean;
  onClick?: () => void;
}

const ClickableTextInput = (props: IProps) => {
  const {
    inputConntainerStyle,
    inputLabel,

    value,
    inputStyle,
    containerStyle,
    onClick,
    isEditable = true,
    ...rest
  } = props;

  const [inputValue, setInputValue] = useState<string>(!!value ? value : "");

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
  },

  defaultInputLabelStyle: {
    lineHeight: 22,
    fontFamily: "OpenSans",
    fontSize: 20,
    fontWeight: "300",
    fontStyle: "normal",
    letterSpacing: 0.44,
    color: colors.nblack.almostBlack,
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
