import React from "react";
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
  Text,
  StatusBar,
  Image,
  TouchableOpacity,
  FlatList
} from "react-native";
import { Avatar } from "react-native-elements";
import { connect } from "react-redux";

import { colors } from "@styles/theme";
import ScreenHeader from "../components/headers/ScreenHeader";
import { viewport } from "@styles/viewport";
import EmptyList from "../components/emptyList/EmptyList";
import ImgPlaceHolder from "../assets/img/PodiumIcon.svg";
import Comments from "../assets/img/company.svg";
import VideoItem from "../components/listItems/VideoItem";
import { videoModal, IVideo } from "@mocks/VideoModal";

interface IProps {}
interface IState {
  imgURL: String;
  loading: boolean; // user list loading
  isRefreshing: boolean; //for pull to refresh
  videoData: Array<IVideo>;
}

export const mapStateToProps = (state: any) => {
  return {};
};

export const mapDispatchToProps = (dispatch: any) => {
  return {};
};

export class ViewChallengeScreen extends React.Component<IProps, IState> {
  public componentDidMount = async () => {};

  state = {
    loading: false, // user list loading
    isRefreshing: false, //for pull to refresh
    videoData: videoModal
  };

  onRefresh = () => {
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

  handleLoadMore = () => {
    console.log("AddMore");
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
        <View style={styles.header}>
          <View style={{ flexDirection: "row" }}>
            <View style={{ flex: 0.25, marginBottom: 5 }}>
              <Avatar
                rounded
                size="large"
                source={{
                  uri:
                    "https://s3.amazonaws.com/uifaces/faces/twitter/ladylexy/128.jpg"
                }}
              ></Avatar>
            </View>
            <View
              style={{
                flex: 0.75,

                marginBottom: 5,
                marginRight: 15
              }}
            >
              <View style={{ width: "80%", marginTop: 10 }}>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between"
                  }}
                >
                  <View
                    style={{
                      flexDirection: "row"
                    }}
                  >
                    <Comments />
                    <Text style={{ marginLeft: 10 }}>0</Text>
                  </View>

                  <View
                    style={{
                      flexDirection: "row"
                    }}
                  >
                    <Comments />
                    <Text style={{ marginLeft: 10 }}>0</Text>
                  </View>
                </View>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    marginTop: 10
                  }}
                >
                  <View
                    style={{
                      flexDirection: "row"
                    }}
                  >
                    <Comments />
                    <Text style={{ marginLeft: 10 }}>0</Text>
                  </View>
                </View>
              </View>
              <View style={{ flexDirection: "row" }}></View>
            </View>
          </View>
          <View style={{ flex: 1, marginRight: 10 }}>
            <Text style={{ flexShrink: 1 }}>
              Welcome to #Crossfit challenge! Submit your best workout clipfor a
              chance to win! Don't forget to tag your post and have fun
            </Text>
          </View>
        </View>

        <View style={styles.seprator}></View>
        <View style={styles.detailView}>
          <FlatList
            data={videoModal}
            contentContainerStyle={{
              flexGrow: 1,
              paddingBottom: 100
            }}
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
                bottomLeftImg={<Comments />}
                bottomRightImg={<Comments />}
              />
            )}
            ListEmptyComponent={
              <EmptyList
                textInfo={
                  "Be  the first to submit a video to \n this chellange!"
                }
                placeholder={<ImgPlaceHolder />}
              />
            }
          />
        </View>
      </View>
    );
  }
}

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(ViewChallengeScreen);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    backgroundColor: colors.backgroundGray
  },
  header: {
    height: viewport.height * 0.2,
    width: viewport.width,
    marginLeft: 10,
    marginRight: 10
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
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 50,
    marginLeft: 10
  }
});
