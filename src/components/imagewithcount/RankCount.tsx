import { Input1 } from "@components/texts";
import { colors, fontSizes } from "@styles/theme";
import React from "react";
import { StyleSheet, TouchableOpacity } from "react-native";
import { Rank } from "@assets/images";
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
      <Rank width={16} height={16} />
      <Input1 style={[styles.countStyle, textStyle]}>
        {pendingCount + "/" + totalCount}
      </Input1>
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
