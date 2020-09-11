import { colors, viewport } from "@styles/theme";
import React, { useEffect, useState } from "react";
import { StyleSheet, TouchableOpacity } from "react-native";
import { Input, InputProps } from "react-native-elements";

interface IProps extends InputProps {
  inputLabel?: string;
  inputStyle?: Object;
  placeholder?: string;
  getFinalValue?: (inputValue: string) => void;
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
    getFinalValue,

    value,
    inputStyle,
    containerStyle,
    onClick,
    isEditable = false,
    ...rest
  } = props;

  return (
    <TouchableOpacity activeOpacity={0} onPress={onClick}>
      <Input
        {...rest}
        label={inputLabel}
        editable={isEditable}
        labelStyle={styles.defaultInputLabelStyle}
        containerStyle={[styles.defaultContainerStyle, containerStyle]}
        inputStyle={[styles.defaultInputStyle, inputStyle]}
        inputContainerStyle={styles.defaultInputContainerStyle}
        value={value}
        errorStyle={styles.defaultErrorStyle}
      />
    </TouchableOpacity>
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
    height: 22,
    fontFamily: "OpenSans",
    fontSize: 16,
    fontWeight: "300",
    fontStyle: "normal",
    letterSpacing: 0.35,
    color: colors.nblack.almostBlack,
  },

  defaultErrorStyle: {
    height: 0,
    padding: 0,
    margin: 0,
  },
});

// import { colors, viewport } from "@styles/theme";
// import React from "react";
// import { StyleSheet, Text, TouchableWithoutFeedback, View } from "react-native";
// import { InputProps, Input } from "react-native-elements";
// /**
//  * clickable text input component
//  *
//  * @author Pooja Soni
//  */
// interface IProps extends InputProps {
//   inputLabel?: string;

//   onClick?: () => void;
// }

// const ClickableTextInput = (props: IProps) => {
//   const { inputLabel, onClick, ...rest } = props;

//   return (
//     <Input
//     {...rest}
//     label={inputLabel}
//     editable={isEditable}
//     labelStyle={styles.defaultInputLabelStyle}
//     containerStyle={[styles.defaultContainerStyle, containerStyle]}
//     inputStyle={[styles.defaultInputStyle, inputStyle]}
//     inputContainerStyle={styles.defaultInputContainerStyle}
//     value={inputValue}
//     errorStyle={styles.defaultErrorStyle}
//     onChangeText={(value) => setInputValue(value)}
//     onEndEditing={() => getFinalValue(inputValue)}

//   />
//     // <TouchableWithoutFeedback onPress={onClick}>
//     //   <View>
//     //     <Text style={styles.defaultInputStyle}>{inputLabel}</Text>
//     //     <View style={styles.defaultInputContainerStyle} />
//     //   </View>
//     // </TouchableWithoutFeedback>
//   );
// };

// export default ClickableTextInput;

// const styles = StyleSheet.create({
//   defaultContainerStyle: {
//     display: "flex",
//     flexDirection: "column",
//     width: viewport.width * 0.93,
//     backgroundColor: colors.nWhite.white,

//     paddingLeft: 0,
//     paddingRight: 0,
//   },

//   defaultInputContainerStyle: {
//     borderStyle: "solid",
//     borderBottomWidth: 1,
//     borderColor: colors.ngray.Gray,
//     marginTop: 10,
//     width: viewport.width * 0.922,
//   },

//   defaultInputStyle: {
//     fontFamily: "OpenSans",
//     fontSize: 16,
//     fontWeight: "300",
//     fontStyle: "normal",
//     letterSpacing: 0.35,
//     color: colors.grey,
//   },

//   defaultErrorStyle: {
//     height: 0,
//     padding: 0,
//     margin: 0,
//   },
// });
