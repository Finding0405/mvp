import { Input1 } from "@components/texts";
import { colors } from "@styles/colors";
import { fontSizes } from "@styles/theme";
import { viewport } from "@styles/viewport";
import React from "react";
import { StyleSheet, View } from "react-native";

interface IProps {
  title: string;
  info: any;
  titleStyle?: object;
}
export const AccountInfoRow = (props: IProps) => {
  const { title, info, titleStyle } = props;
  return (
    <View style={styles.subView}>
      <View style={styles.itemView}>
        <Input1 style={[styles.defaultTitleStyle, titleStyle]}>{title}</Input1>
      </View>
      <View style={styles.itemView}>
        <Input1
          style={[
            styles.infoStyle,
            { color: info === "" ? colors.grey : colors.black },
          ]}
        >
          {info === "" ? title : info}
        </Input1>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  defaultTitleStyle: {
    fontFamily: "OpenSans",
    fontSize: fontSizes.f5,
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
    fontSize: fontSizes.f5,
    fontWeight: "300",
    fontStyle: "normal",
    letterSpacing: 0.35,
  },
});
