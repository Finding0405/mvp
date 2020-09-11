import { Participants } from "@assets/images";
import { ViewChallengeHeader } from "@components/headers";
import { IVideo, videoModal } from "@mocks/VideoModal";
import { colors } from "@styles/theme";
import { viewport } from "@styles/viewport";
import React from "react";
import {
  FlatList,
  RefreshControl,
  StatusBar,
  StyleSheet,
  View
} from "react-native";
import { PodiumIcon } from "@assets/images";
import EmptyList from "../components/emptyList/EmptyList";
import ScreenHeader from "../components/headers/ScreenHeader";
import VideoItem from "../components/listItems/VideoItem";

interface IProps {}
interface IState {
  imgURL: String;
  loading: boolean; // user list loading
  isRefreshing: boolean; //for pull to refresh
  videoData: Array<IVideo>;
}

export default class ViewChallengeScreen extends React.Component<
  IProps,
  IState
> {
  public componentDidMount = async () => {};

  state = {
    loading: false, // user list loading
    isRefreshing: false, //for pull to refresh
    videoData: videoModal
  };

  private onRefresh = () => {
    this.setState({ isRefreshing: true }, () => {
      videoModal.push({
        videoUrl:
          "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
        posterImage:
          "https://upload.wikimedia.org/wikipedia/commons/c/c5/Big_buck_bunny_poster_big.jpg",
        userName: "UserName",
        commentCount: "100K",
        playCount: "200k",
        voteCount: "200k",
        profileUrl:
          "https://cdn.fastly.picmonkey.com/contentful/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=800&h=661&q=70&fm=webp"
      });
    }); // true isRefreshing flag for enable pull to refresh indicator
    this.setState({
      isRefreshing: false,
      videoData: videoModal
    });
  };

  private handleLoadMore = () => {
    var items: Array<IVideo> = this.state.videoData;
    items.map(item => {
      items.push(item);
    });

    this.setState({
      videoData: items
    });
  };

  public render() {
    return (
      <View style={styles.container}>
        <StatusBar hidden />
        <ScreenHeader headerCenterTitle={"#Crossfit"} />

        <ViewChallengeHeader
          imageURI={
            "https://upload.wikimedia.org/wikipedia/commons/c/c5/Big_buck_bunny_poster_big.jpg"
          }
          chellangeEndTime={1600164610000}
          userLikes={"10K"}
          userViews={"12K"}
          chellangeHighlights={
            "Welcome to #Crossfit challenge! Submit your best workout clip for a chance to win! Don't forget to tag your post and have fun"
          }
        />
        <View style={styles.seprator}></View>
        <View style={styles.detailView}>
          <FlatList
            data={this.state.videoModal}
            contentContainerStyle={styles.listContainer}
            refreshControl={
              <RefreshControl
                refreshing={this.state.isRefreshing}
                onRefresh={this.onRefresh}
              />
            }
            onEndReached={this.handleLoadMore}
            numColumns={3}
            renderItem={({ item }) => (
              <VideoItem
                item={item}
                bottomLeftImg={<Participants />}
                bottomRightImg={<Participants />}
              />
            )}
            ListEmptyComponent={
              <EmptyList
                textInfo={
                  "Be  the first to submit a video to \n this chellange!"
                }
                placeholder={<PodiumIcon />}
              />
            }
          />
        </View>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    backgroundColor: colors.backgroundGray
  },
  header: {
    height: viewport.height * 0.25,
    width: viewport.width
  },
  detailView: {
    height: viewport.height * 0.7,
    width: viewport.width
  },
  seprator: {
    height: 2,
    width: viewport.width,
    backgroundColor: colors.darkGrey
  },
  listContainer: {
    flexGrow: 1,
    paddingBottom: 100
  }
});
