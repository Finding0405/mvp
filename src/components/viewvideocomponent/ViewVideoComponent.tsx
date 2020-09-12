import MoreIcon from "@assets/img/More.svg";
import { CommentCount, PlayCount, VoteCount } from "@components/imagewithcount";
import OptionsPicker from "@components/modals/OptionsPickerModal";
import { ProfileWithText } from "@components/profilewithtext";
import { VideoPlayer } from "@components/videoPlayers";
import { shareData } from "@mocks/ShareModal";
import { colors, fontSizes } from "@styles/theme";
import React from "react";
import { StatusBar, StyleSheet, View } from "react-native";
import GestureRecognizer from "react-native-swipe-gestures";
import { BronzeSmall } from "@assets/images";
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
    onSwipeDown
  } = props;

  const config = {
    velocityThreshold: 0.3,
    directionalOffsetThreshold: 80
  };

  return (
    <GestureRecognizer
      onSwipeUp={onSwipeUp}
      onSwipeDown={onSwipeDown}
      onSwipeLeft={onSwipeLeft}
      onSwipeRight={onSwipeRight}
      config={config}
      style={styles.gestureStyle}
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
            <View style={styles.coinCoiunt}>
              <BronzeSmall width={20} height={20} />
            </View>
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
    flex: 1
  },
  gestureStyle: {
    flex: 1,
    backgroundColor: "rgba(52, 52, 52, 0.8)"
  },
  titleStyle: {
    fontFamily: "OpenSans",
    fontSize: fontSizes.f9,
    fontWeight: "normal",
    fontStyle: "normal",
    letterSpacing: 0.53,
    textAlign: "center",
    color: colors.nblue.rizeBlue
  },
  topView: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    position: "absolute",
    top: StatusBar.currentHeight + 10
  },
  bottomViewStyle: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    position: "absolute",
    bottom: 15
  },
  coinView: {
    flexDirection: "row",
    alignItems: "center"
  },
  coinImgStyle: {
    width: 24,
    height: 24,
    borderRadius: 12
  },
  coinCoiunt: {
    marginRight: 20
  }
});
