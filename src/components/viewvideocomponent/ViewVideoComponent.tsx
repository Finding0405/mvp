import React from 'react';
import { Button, ButtonProps } from 'react-native-elements';
import Icon from 'react-native-vector-icons/FontAwesome';
import { StyleSheet, View,StatusBar } from 'react-native';
import { colors, viewport } from '@styles/theme';
import { PlayCount, CommentCount, VoteCount } from '@components/imagewithcount';
import { ProfileWithText } from '@components/profilewithtext';
import { CommonImage } from '@components/images';
import { coinLogo } from '@assets/images';
import { VideoPlayer } from '@components/videoPlayers';

/**
 * To display video with vote,play,comments count
 * @author Akshay Ambaliya
 */
interface IProps {
  isPlay: boolean,
  videoUrl: string,
  posterImage: string,
  profileUrl: string,
  userName: string,
  commentCount: string,
  playCount: string,
  voteCount:string,
  onProfileClick: () => void,
  onCommentCountClick: () => void,
  onPlayCountClick: () => void,
  onVoteCountClick:()=>void,
  onVideoEnd: () => void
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
    onVideoEnd
  } = props

  return (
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
          onPress={onProfileClick} />
        <View style={styles.coinView}>
          <CommonImage
            resizeMode={'contain'}
            source={coinLogo}
            imageStyle={styles.coinImgStyle} />
        </View>
      </View>

      <View style={styles.bottomViewStyle}>
        <PlayCount
          count={playCount}
          onPress={onPlayCountClick} />
        <VoteCount
          count={voteCount}
          onPress={onVoteCountClick} />
        <CommentCount
          count={commentCount}
          onPress={onCommentCountClick} />

      </View>
    </View>
  );
}

export default ViewVideoComponents;





export const styles = StyleSheet.create({

  mainView: {
   flex:1
  }
  ,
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
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    position: 'absolute',
    top: StatusBar.currentHeight
  },
  bottomViewStyle: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    position: 'absolute',
    bottom: 10
  },
  coinView: {
    flexDirection: 'row'
  },
  coinImgStyle: {
    width: 24,
    height: 24,
    borderRadius: 12,
  }
});