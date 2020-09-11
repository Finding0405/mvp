import { BronzeSmall, GoldSmall, SilverSmall } from "@assets/images";
import { CommonImage } from "@components/images";
import { CommentCount, PlayCount, VoteCount } from "@components/imagewithcount";
import { ProfileWithText } from "@components/profilewithtext";
import { Input1Black } from "@components/texts";
import { fontSizes, viewport } from "@styles/theme";
import React from "react";
import { StyleSheet, View } from "react-native";
interface IProps {
  id: number;
  rank: number;
  profileUrl: string;
  userName: string;
  viewsCount: string;
  votesCount: string;
  commentsCount: string;
  backgroundImageUrl: string;
  onProfileClick?: () => void;
  onCommentCountClick?: () => void;
  onViewCountClick?: () => void;
  onVoteCountClick?: () => void;
}

export default function LeaderboardCardItem(props: IProps): React.ReactElement {
  const {
    id,
    rank,
    profileUrl,
    userName,
    viewsCount,
    commentsCount,
    votesCount,
    backgroundImageUrl,
    onProfileClick,
    onCommentCountClick,
    onViewCountClick,
    onVoteCountClick,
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
    <View style={styles.container}>
      <CommonImage
        source={{ uri: backgroundImageUrl }}
        containerStyle={styles.imageStyle}
        resizeMode={"cover"}
      />
      <View style={styles.rankView}>{displayRank(rank)}</View>

      <View style={styles.bottomView}>
        <View style={styles.profileView}>
          <ProfileWithText
            name={userName}
            profileUrl={profileUrl}
            onPress={onProfileClick}
          />
        </View>
        <View style={styles.countmainView}>
          <PlayCount count={viewsCount} onPress={onViewCountClick} />
          <VoteCount count={votesCount} onPress={onVoteCountClick} />
          <CommentCount count={commentsCount} onPress={onCommentCountClick} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: viewport.width * 0.05,
  },
  imageStyle: {
    width: viewport.width * 0.9,
    height: viewport.height * 0.65,
    borderRadius: 10,
  },
  rankView: {
    position: "absolute",
    top: 20,
    left: 20,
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
  bottomView: {
    position: "absolute",
    bottom: 10,
  },
  countmainView: {
    width: viewport.width * 0.9,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  profileView: {
    marginBottom: 15,
    alignItems: "flex-start",
  },
  ribbonStyle: {
    width: 50,
    height: 50,
  },
});
