import React from "react";
import { Button, ButtonProps, Image, Text } from "react-native-elements";
import Icon from "react-native-vector-icons/FontAwesome";
import { StyleSheet, View, TouchableOpacity } from "react-native";
import { colors, viewport, fontSizes } from "@styles/theme";
import { googleLogo } from "@assets/images";
import Rank from "@assets/img/rank.svg";
/**
 * @author Pooja Soni
 */
interface IProps {
  count: string;
  onPress?: () => void;
  textStyle?: object;
  totalCount?: number;
  pendingCount?: number;
}

const RankCount = (props: IProps) => {
  const { totalCount, pendingCount, onPress, textStyle } = props;

  return (
    <TouchableOpacity style={styles.mainView} onPress={onPress}>
      {/* <Image source={googleLogo} style={{ width: 20, height: 20 }} /> */}
      <Rank />
      <Text style={[styles.countStyle, textStyle]}>
        {pendingCount}/{totalCount}
      </Text>
    </TouchableOpacity>
  );
};

export default RankCount;

export const styles = StyleSheet.create({
  mainView: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  countStyle: {
    fontFamily: "OpenSans",
    fontSize: fontSizes.f5,
    fontWeight: "normal",
    fontStyle: "normal",
    color: colors.white,
    marginLeft: 5,
  },
});
