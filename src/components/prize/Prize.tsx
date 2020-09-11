import { BronzeSmall } from "@assets/images";
import { Input1 } from "@components/texts";
import { colors, fontSizes } from "@styles/theme";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { Text } from "react-native-elements";

interface IProps {
  number: string;
  prize: string;
  onPress?: () => void;
}

const Prize = (props: IProps) => {
  const { number, onPress, prize } = props;

  return (
    <TouchableOpacity style={styles.mainView} onPress={onPress}>
      <Input1 style={styles.numberText}>{number}</Input1>
      <View style={styles.prizeView}>
        <BronzeSmall />
        <Text style={styles.prizeText}>{prize}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default Prize;

export const styles = StyleSheet.create({
  mainView: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.white,
    borderRadius: 10,
    padding: 10,
  },
  numberText: {
    fontFamily: "OpenSans",
    fontSize: 20,
    fontWeight: "normal",
    fontStyle: "normal",
    letterSpacing: 0,
    color: colors.black,
  },
  prizeView: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  prizeText: {
    fontFamily: "OpenSans",
    fontSize: fontSizes.f5,
    fontWeight: "300",
    fontStyle: "normal",
    letterSpacing: 0.35,
    color: colors.black,
    marginLeft: 10,
  },
});
