import { Input1 } from "@components/texts";
import { colors, fontSizes } from "@styles/theme";
import { getInitials } from "@utils/InitialsUtils";
import React from "react";
import { StyleSheet, View } from "react-native";
import { Avatar } from "react-native-elements";

interface IProps {
  name: string;
  profileUrl: string;
  onPress?: () => void;
}

const ProfileWithText = (props: IProps) => {
  const { name, onPress, profileUrl } = props;

  return (
    <View style={styles.mainView}>
      <Avatar
        rounded
        size={"medium"}
        source={{ uri: profileUrl }}
        title={getInitials(name)}
        onPress={onPress}
      />
      <Input1 style={styles.countStyle}>{name}</Input1>
    </View>
  );
};

export default ProfileWithText;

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
  imgStyle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderColor: colors.white,
    borderWidth: 1,
  },
});
