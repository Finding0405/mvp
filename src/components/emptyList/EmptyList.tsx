import { viewport } from "@styles/theme";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface IProps {
  placeholder: any;
  textInfo: String;
}

const EmptyList = (props: IProps) => {
  const { placeholder, textInfo, ...rest } = props;
  return (
    <View style={styles.defaultContainerStyle}>
      <View>{props.placeholder}</View>
      <View style={styles.marginTop}>
        <Text style={styles.textStyle}>{textInfo}</Text>
      </View>
    </View>
  );
};

export default EmptyList;

export const styles = StyleSheet.create({
  defaultContainerStyle: {
    flex: 1,
    width: viewport.width,
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },
  marginTop: {
    marginTop: 10
  },
  textStyle: {
    textAlign: "center"
  }
});
