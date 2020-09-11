import { BronzeSmall, GoldSmall, SilverSmall } from "@assets/images";
import { Input1Black, Input1Gray } from "@components/texts";
import { fontSizes, viewport } from "@styles/theme";
import React from "react";
import { StyleSheet, TouchableOpacity } from "react-native";
import { Avatar } from "react-native-elements";

interface IProps {
  id: number;
  rank: number;
  profileUrl: string;
  userName: string;
  viewsCount: string;
  votesCount: string;
  commentsCount: string;
  onPress?: () => void;
}

export default function LeaderboardListItem(props: IProps): React.ReactElement {
  const {
    id,
    rank,
    profileUrl,
    userName,
    viewsCount,
    commentsCount,
    votesCount,
    onPress,
  } = props;

  const displayRank = (rank) => {
    switch (rank) {
      case 1:
        return <GoldSmall />;
      case 2:
        return <SilverSmall />;
      case 3:
        return <BronzeSmall />;
      default:
        return (
          <Input1Black style={styles.rankStyle}>{rank.toString()}</Input1Black>
        );
    }
  };

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      {displayRank(rank)}
      <Avatar
        rounded
        size={"medium"}
        source={{ uri: profileUrl }}
        title={userName}
      />
      <Input1Gray style={styles.textStyles}>{votesCount}</Input1Gray>
      <Input1Gray style={styles.textStyles}>{viewsCount}</Input1Gray>
      <Input1Gray style={styles.textStyles}>{commentsCount}</Input1Gray>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: viewport.width * 0.05,
  },
  rankStyle: {
    fontFamily: "OpenSans",
    fontSize: fontSizes.f5,
    fontWeight: "300",
    fontStyle: "normal",
    letterSpacing: 0,
    color: "#2e3638",
    width: viewport.width * 0.1,
    textAlign: "center",
  },
  textStyles: {
    fontFamily: "OpenSans",
    fontSize: fontSizes.f5,
    fontWeight: "300",
    fontStyle: "normal",
    letterSpacing: 0,
    color: "#2e3638",
    width: viewport.width * 0.22,
    textAlign: "center",
  },
  ribbonStyle: {
    width: 25,
    height: 25,
  },
  ribbonViewStyle: {
    width: viewport.width * 0.1,
    height: 10,
    justifyContent: "center",
    alignItems: "center",
  },
});
