import { Input1 } from "@components/texts";
import { colors, fontSizes, viewport } from "@styles/theme";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { Avatar } from "react-native-elements";
import { getInitials } from "@utils/InitialsUtils";

interface IProps {
  id: number;
  profileUrl: string;
  userName: string;
  voteCount: string;
  challengesCount: string;
  containerStyles?: object;
  onPress: () => void;
}

export default function UserSearchItem(props: IProps): React.ReactElement {
  const {
    id,
    profileUrl,
    userName,
    voteCount,
    challengesCount,
    onPress,
    containerStyles,
  } = props;

  return (
    <TouchableOpacity
      style={
        containerStyles
          ? { ...styles.container, ...containerStyles }
          : styles.container
      }
      onPress={onPress}
    >
      <Avatar
        rounded
        size={"large"}
        source={{
          uri: profileUrl,
        }}
        title={getInitials(userName)}
      />
      <View style={styles.userInfo}>
        <Input1 style={styles.userNameText}>{userName}</Input1>
        <Input1 style={[styles.userNameText, { fontWeight: "300" }]}>
          {challengesCount + " Challenges • " + voteCount + " Votes"}
        </Input1>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: viewport.width * 0.9,
    backgroundColor: colors.offWhiteBG,
    flexDirection: "row",
    marginLeft: viewport.width * 0.05,
    alignItems: "center",
  },
  userNameText: {
    fontFamily: "OpenSans",
    fontSize: fontSizes.f5,
    fontWeight: "normal",
    fontStyle: "normal",
    letterSpacing: 0.35,
    color: colors.black,
  },
  userInfo: {
    paddingLeft: 20,
  },
});
