import React, { Children } from "react";
import { Button, ButtonProps } from "react-native-elements";
import Icon from "react-native-vector-icons/FontAwesome";
import { StyleSheet, TouchableOpacity, View, Text } from "react-native";
import { colors, viewport } from "@styles/theme";
import { CommonImage } from "@components/images";
import { googleLogo } from "@assets/images";
import { SmallText1, SmallText1Black } from "@components/texts";

interface IProps {
  placeholder: any;
  textInfo: String;
}

const EmptyList = (props: IProps) => {
  const { placeholder, textInfo, ...rest } = props;
  return (
    <View style={styles.defaultContainerStyle}>
      <View>{props.placeholder}</View>
      <View style={{ marginTop: 10 }}>
        <Text style={{ textAlign: "center" }}>{textInfo}</Text>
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
  }
});
