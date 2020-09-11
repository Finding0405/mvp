import React from "react";

import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { colors } from "@styles/colors";
import { viewport } from "@styles/viewport";
interface IProps {
  title: string;
  info: string | number;
  titleStyle?: object;
}
export const AccountInfoRow = (props: IProps) => {
  const { title, info, titleStyle } = props;
  return (
    <View style={styles.subView}>
      <View style={styles.itemView}>
        <Text style={[styles.defaultTitleStyle, titleStyle]}>{title}</Text>
      </View>
      <View style={styles.itemView}>
        <Text
          style={[
            styles.infoStyle,
            { color: info === "" ? colors.grey : colors.black },
          ]}
        >
          {info === "" ? title : info}
        </Text>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  defaultTitleStyle: {
    fontFamily: "OpenSans",
    fontSize: 16,
    fontWeight: "normal",
    fontStyle: "normal",
    lineHeight: 22,
    letterSpacing: 0.35,
    color: colors.black,
  },
  subView: {
    flexDirection: "row",
    paddingVertical: 5,
    width: viewport.width * 0.6,
  },
  itemView: { flex: 1 },
  infoStyle: {
    fontFamily: "OpenSans",
    fontSize: 16,
    fontWeight: "300",
    fontStyle: "normal",
    letterSpacing: 0.35,
  },
});
