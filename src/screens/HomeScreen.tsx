import React from 'react';
import { RefreshControl, ScrollView, StyleSheet, View, Text } from 'react-native';
import { connect } from 'react-redux';

import { colors } from '@styles/theme';
import { AuthenticationService } from '@services/AuthenticationService';
import { ChallengeRepository } from '@repositories/Challenge';
import { ProfileRepository } from '@repositories/profile';
import { ViewVideoComponents } from '@components/viewvideocomponent';
interface IProps {
}
interface IState {
}

export const mapStateToProps = (state: any) => {
  return {
  };
};

export const mapDispatchToProps = (dispatch: any) => {
  return {
  };
};

export class HomeScreen extends React.Component<IProps, IState> {

  public componentDidMount = async () => {
    await ChallengeRepository.getChallenges();
    await ProfileRepository.getMyProfile();
    // await ProfileRepository.createProfile();
  }

  public render() {
    console.log(" Redux auth token ", AuthenticationService.getAccessToken());
    return (
      <View
        style={styles.container}
      >
        <ViewVideoComponents
          isPlay={true}
          videoUrl={'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'}
          posterImage={'https://upload.wikimedia.org/wikipedia/commons/c/c5/Big_buck_bunny_poster_big.jpg'}
          userName={'UserName'}
          commentCount={'300'}
          playCount={'200'}
          voteCount={'200'}
          profileUrl={'https://cdn.fastly.picmonkey.com/contentful/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=800&h=661&q=70&fm=webp'}
          onCommentCountClick={() => {
            console.log("onCommentClick")
          }}
          onPlayCountClick={() => {
            console.log("onPlayCount")
          }}
          onVoteCountClick={() => {
            console.log("onVoteCount")
          }}
          onProfileClick={() => {
            console.log("onProfileClick")
          }}
          onVideoEnd={() => {

          }}
        />

      </View>
    );
  }
}

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(HomeScreen);

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
});
