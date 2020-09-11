import React from "react";
import { Button, ButtonProps } from "react-native-elements";
import Icon from "react-native-vector-icons/FontAwesome";
import { StyleSheet, View, StatusBar } from "react-native";
import { colors, viewport } from "@styles/theme";
import { PlayCount, CommentCount, VoteCount } from "@components/imagewithcount";
import { ProfileWithText } from "@components/profilewithtext";
import { CommonImage } from "@components/images";
import { coinLogo } from "@assets/images";
import { VideoPlayer } from "@components/videoPlayers";
import GestureRecognizer from "react-native-swipe-gestures";
import MoreIcon from "@assets/img/More.svg";
import OptionsPicker from "@components/modals/OptionsPickerModal";
import { openShareModal } from "@utils/ShareUtil";
import { shareData } from "@mocks/ShareModal";
/**
 * To display video with vote,play,comments count
 * @author Akshay Ambaliya
 */
interface IProps {
  isPlay: boolean;
  videoUrl: string;
  posterImage: string;
  profileUrl: string;
  userName: string;
  commentCount: string;
  playCount: string;
  voteCount: string;
  onProfileClick: () => void;
  onCommentCountClick: () => void;
  onPlayCountClick: () => void;
  onVoteCountClick: () => void;
  onVideoEnd: () => void;
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
  onSwipeUp: () => void;
  onSwipeDown: () => void;
}

const ViewVideoComponents = (props: IProps) => {
  const {
    isPlay,
    videoUrl,
    posterImage,
    profileUrl,
    userName,
    commentCount,
    voteCount,
    playCount,
    onProfileClick,
    onCommentCountClick,
    onPlayCountClick,
    onVoteCountClick,
    onVideoEnd,
    onSwipeLeft,
    onSwipeRight,
    onSwipeUp,
    onSwipeDown,
  } = props;

  const config = {
    velocityThreshold: 0.3,
    directionalOffsetThreshold: 80,
  };

  return (
    <GestureRecognizer
      onSwipeUp={onSwipeUp}
      onSwipeDown={onSwipeDown}
      onSwipeLeft={onSwipeLeft}
      onSwipeRight={onSwipeRight}
      config={config}
      style={{
        flex: 1,
        backgroundColor: "rgba(52, 52, 52, 0.8)",
      }}
    >
      <View style={styles.mainView}>
        <VideoPlayer
          isPLay={isPlay}
          videoUrl={videoUrl}
          posterImageUrl={posterImage}
          onVideoEnd={onVideoEnd}
        />
        <View style={styles.topView}>
          <ProfileWithText
            name={userName}
            profileUrl={profileUrl}
            onPress={onProfileClick}
          />
          <View style={styles.coinView}>
            <OptionsPicker data={shareData}>
              <MoreIcon />
            </OptionsPicker>
          </View>
        </View>

        <View style={styles.bottomViewStyle}>
          <PlayCount count={playCount} onPress={onPlayCountClick} />
          <VoteCount count={voteCount} onPress={onVoteCountClick} />
          <CommentCount count={commentCount} onPress={onCommentCountClick} />
        </View>
      </View>
    </GestureRecognizer>
  );
};

export default ViewVideoComponents;

export const styles = StyleSheet.create({
  mainView: {
    flex: 1,
  },
  titleStyle: {
    fontFamily: "OpenSans",
    fontSize: 24,
    fontWeight: "normal",
    fontStyle: "normal",
    letterSpacing: 0.53,
    textAlign: "center",
    color: colors.nblue.rizeBlue,
  },
  topView: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    position: "absolute",
    top: StatusBar.currentHeight,
  },
  bottomViewStyle: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    position: "absolute",
    bottom: 10,
  },
  coinView: {
    flexDirection: "row",
  },
  coinImgStyle: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },
});
