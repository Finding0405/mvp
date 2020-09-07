import React from 'react';
import { RefreshControl, ScrollView, StyleSheet, View, Text ,StatusBar} from 'react-native';
import { connect } from 'react-redux';

import { colors } from '@styles/theme';
import { AuthenticationService } from '@services/AuthenticationService';
import { ChallengeRepository } from '@repositories/Challenge';
import { ProfileRepository } from '@repositories/profile';
import { ViewVideoComponents } from '@components/viewvideocomponent';
import ViewPager from '@react-native-community/viewpager';

import { PAGE_SIZE } from '@constants/config';
interface IProps {
}
interface IState {
  selectedIndex: number,
}

export const mapStateToProps = (state: any) => {
  return {
  };
};

export const mapDispatchToProps = (dispatch: any) => {
  return {
  };
};
interface IVideo {
  videoUrl: string,
  posterImage: string,
  userName: string,
  commentCount: string,
  playCount: string,
  voteCount: string,
  profileUrl: string,
}
const videos: Array<IVideo> = [
  {
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    posterImage: 'https://upload.wikimedia.org/wikipedia/commons/c/c5/Big_buck_bunny_poster_big.jpg',
    userName: 'UserName',
    commentCount: '300',
    playCount: '200',
    voteCount: '200',
    profileUrl: 'https://cdn.fastly.picmonkey.com/contentful/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=800&h=661&q=70&fm=webp'
  },
  {
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    posterImage: 'https://upload.wikimedia.org/wikipedia/commons/c/c5/Big_buck_bunny_poster_big.jpg',
    userName: 'UserName',
    commentCount: '300',
    playCount: '200',
    voteCount: '200',
    profileUrl: 'https://cdn.fastly.picmonkey.com/contentful/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=800&h=661&q=70&fm=webp'
  },
  {
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    posterImage: 'https://upload.wikimedia.org/wikipedia/commons/c/c5/Big_buck_bunny_poster_big.jpg',
    userName: 'UserName',
    commentCount: '300',
    playCount: '200',
    voteCount: '200',
    profileUrl: 'https://cdn.fastly.picmonkey.com/contentful/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=800&h=661&q=70&fm=webp'
  },
  {
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    posterImage: 'https://upload.wikimedia.org/wikipedia/commons/c/c5/Big_buck_bunny_poster_big.jpg',
    userName: 'UserName',
    commentCount: '300',
    playCount: '200',
    voteCount: '200',
    profileUrl: 'https://cdn.fastly.picmonkey.com/contentful/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=800&h=661&q=70&fm=webp'
  },
  {
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    posterImage: 'https://upload.wikimedia.org/wikipedia/commons/c/c5/Big_buck_bunny_poster_big.jpg',
    userName: 'UserName',
    commentCount: '300',
    playCount: '200',
    voteCount: '200',
    profileUrl: 'https://cdn.fastly.picmonkey.com/contentful/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=800&h=661&q=70&fm=webp'
  },
  {
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    posterImage: 'https://upload.wikimedia.org/wikipedia/commons/c/c5/Big_buck_bunny_poster_big.jpg',
    userName: 'UserName',
    commentCount: '300',
    playCount: '200',
    voteCount: '200',
    profileUrl: 'https://cdn.fastly.picmonkey.com/contentful/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=800&h=661&q=70&fm=webp'
  },
  {
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    posterImage: 'https://upload.wikimedia.org/wikipedia/commons/c/c5/Big_buck_bunny_poster_big.jpg',
    userName: 'UserName',
    commentCount: '300',
    playCount: '200',
    voteCount: '200',
    profileUrl: 'https://cdn.fastly.picmonkey.com/contentful/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=800&h=661&q=70&fm=webp'
  },
  {
    videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    posterImage: 'https://upload.wikimedia.org/wikipedia/commons/c/c5/Big_buck_bunny_poster_big.jpg',
    userName: 'UserName',
    commentCount: '300',
    playCount: '200',
    voteCount: '200',
    profileUrl: 'https://cdn.fastly.picmonkey.com/contentful/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=800&h=661&q=70&fm=webp'
  },
]

export class HomeScreen extends React.Component<IProps, IState> {

  public componentDidMount = async () => {
    await ChallengeRepository.getChallenges();
    await ProfileRepository.getMyProfile();
    // await ProfileRepository.createProfile();
  }
  state = {
    selectedIndex: 0
  }

  /**
   *For the pagination 
   */
  onPageSelected = (e) => {
    this.setState({
      selectedIndex: e.nativeEvent.position
    }, () => {
      if (this.state.selectedIndex > 0 && this.state.selectedIndex % PAGE_SIZE === 0) {
        const page = this.state.selectedIndex / PAGE_SIZE
        // do api call with page + 1
        console.log("Api call")
      }
    });

  };

  public render() {
    console.log(" Redux auth token ", AuthenticationService.getAccessToken());
    return (
      <ViewPager style={styles.viewPager} overScrollMode={'auto'} initialPage={0} orientation={'vertical'} onPageSelected={this.onPageSelected}>
      <StatusBar translucent />
      {videos.map((item, index) => {
        return (
          <View key={index} style={styles.container}>
            <ViewVideoComponents
              isPlay={this.state.selectedIndex === index ? true : false}
              videoUrl={item.videoUrl}
              posterImage={item.posterImage}
              userName={item.userName}
              commentCount={item.commentCount}
              playCount={item.playCount}
              voteCount={item.voteCount}
              profileUrl={item.profileUrl}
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
            
          </View>)
      })}
    </ViewPager>
    );
  }
}

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(HomeScreen);

const styles = StyleSheet.create({
  container: {
    flex: 1, justifyContent: 'center', alignItems: 'center'
  },
  viewPager: {
    flex: 1,
  },
});
