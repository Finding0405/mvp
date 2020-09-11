import { ModalHeader } from "@components/headers";
import CommentList from "@components/listItems/CommentList";
import { BottomSheetModal } from "@components/modals";
import { PrimaryTextInput } from "@components/textInputs";
import { Input1 } from "@components/texts";
import { ViewVideoComponents } from "@components/viewvideocomponent";
import { PAGE_SIZE } from "@constants/config";
import { commentModal, IComment, loadMoreList } from "@mocks/CommentModal";
import { ITag, tagModal } from "@mocks/TagModal";
import { videoModal } from "@mocks/VideoModal";
import ViewPager from "@react-native-community/viewpager";
import { ChallengeRepository } from "@repositories/Challenge";
import { ProfileRepository } from "@repositories/profile";
import { AuthenticationService } from "@services/AuthenticationService";
import { colors, fontSizes, viewport } from "@styles/theme";
import React from "react";
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StatusBar,
  StyleSheet,
  View,
} from "react-native";
import { connect } from "react-redux";
import { RouteNames } from "@navigation/routes";

interface IProps {
  navigation: any;
}
interface IState {
  isBottomSheetVisible: boolean;
  isShareModalVisible: boolean;
  textInputValue: string;
  loading: boolean; // user list loading
  isRefreshing: boolean; //for pull to refresh
  CommentModal: Array<IComment>;
  taggedData: Array<ITag>;
  isOneSelected: boolean;
  isSelectTagModalVisible: boolean;
  selectedIndex: number;
}

export const mapStateToProps = (state: any) => {
  return {};
};

export const mapDispatchToProps = (dispatch: any) => {
  return {};
};

export class HomeScreen extends React.Component<IProps, IState> {
  public componentDidMount = async () => {
    await ChallengeRepository.getChallenges();
    await ProfileRepository.getMyProfile();
    // await ProfileRepository.createProfile();
  };
  state = {
    textInputValue: "",
    isBottomSheetVisible: false,
    isShareModalVisible: false,
    loading: false, // user list loading
    isRefreshing: false, //for pull to refresh
    CommentModal: commentModal,
    taggedData: tagModal,
    isOneSelected: false,
    isSelectTagModalVisible: false,
    selectedIndex: 0,
  };
  renderFooter = () => {
    //it will show indicator at the bottom of the list when data is loading otherwise it returns null
    if (!this.state.loading) return null;
    return <ActivityIndicator />;
  };

  /**
   *For the pagination
   */
  onPageSelected = (e) => {
    this.setState(
      {
        selectedIndex: e.nativeEvent.position,
      },
      () => {
        if (
          this.state.selectedIndex > 0 &&
          this.state.selectedIndex % PAGE_SIZE === 0
        ) {
          const page = this.state.selectedIndex / PAGE_SIZE;
          // do api call with page + 1
          console.log("Api call");
        }
      }
    );
  };
  private openCommentSheet = () => {
    this.setState({ isBottomSheetVisible: true });
  };
  private dismissCommentSheet = () => {
    this.setState({ isBottomSheetVisible: false });
  };
  private onRefresh = () => {
    this.setState({ isRefreshing: true }, () => {
      commentModal.push({
        id: 29,
        userName: "test",
        profileImage: "f",
        comment: "abc",
      });
    }); // true isRefreshing flag for enable pull to refresh indicator
    this.setState({ isRefreshing: false, CommentModal: commentModal });
  };
  private getComment = () => {};
  handleLoadMore = () => {
    var commentArr: Array<IComment> = this.state.CommentModal;
    loadMoreList.map((item) => {
      commentArr.push(item);
    });
  };
  private itemSeparator = () => <View style={styles.itemSepatorStyle} />;

  private renderComment = ({ item, index }) => <CommentList item={item} />;
  private onSwipeRight = () => {
    this.props.navigation.navigate(RouteNames.viewProfile);
  };
  private onSwipeLeft = () => {
    this.props.navigation.navigate(RouteNames.viewChallenge);
  };
  public render() {
    console.log(" Redux auth token ", AuthenticationService.getAccessToken());
    const childRef = React.createRef();
    //console.log(" Redux auth token ", AuthenticationService.getAccessToken());
    // const filterArr = this.state.taggedData.filter(
    //   item => item.isSelected === true
    // );
    return (
      <View style={{ width: viewport.width, height: viewport.height * 0.955 }}>
        <StatusBar translucent />
        <ViewPager
          style={styles.viewPager}
          overScrollMode={"auto"}
          initialPage={0}
          orientation={"vertical"}
          onPageSelected={this.onPageSelected}
        >
          {videoModal.map((item, index) => {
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
                  onCommentCountClick={this.openCommentSheet}
                  onPlayCountClick={() => {
                    console.log("onPlayCount");
                  }}
                  onVoteCountClick={() => {
                    console.log("onVoteCount");
                  }}
                  onProfileClick={() => {
                    console.log("onProfileClick");
                  }}
                  onVideoEnd={() => {}}
                  onSwipeLeft={this.onSwipeLeft}
                  onSwipeRight={this.onSwipeRight}
                  onSwipeUp={() => {
                    console.log("Swipe Up called");
                  }}
                  onSwipeDown={() => {
                    if (this.state.selectedIndex == 0)
                      console.log("Swipe down called + Api call");
                    else console.log("Swipe down called");
                  }}
                />
              </View>
            );
          })}
        </ViewPager>

        <BottomSheetModal
          maxHeight={viewport.height * 0.66}
          isModalVisible={this.state.isBottomSheetVisible}
          dismiss={this.dismissCommentSheet}
        >
          <ModalHeader
            leftComponent={<View />}
            headerCenterTitle="Comments"
            containerStyle={[
              styles.headerContainerStyle,
              {
                backgroundColor: colors.sheetBackground,
              },
            ]}
            onRightIconPressed={this.dismissCommentSheet}
          />

          <View style={styles.bottomView}>
            <FlatList
              data={this.state.CommentModal}
              refreshControl={
                <RefreshControl
                  refreshing={this.state.isRefreshing}
                  onRefresh={this.onRefresh}
                />
              }
              ListFooterComponent={this.renderFooter}
              contentContainerStyle={styles.contentContainerStyle}
              ItemSeparatorComponent={this.itemSeparator}
              onEndReached={this.handleLoadMore}
              renderItem={this.renderComment}
            />
            <View style={styles.commentView}>
              <PrimaryTextInput
                placeholderTextColor={colors.grey9}
                inputStyle={styles.inputStyle}
                containerStyle={styles.primaryTextInputStyle}
                placeholder={"Add a comment..."}
                getFinalValue={this.getComment}
              />
              <View style={styles.btnView}>
                <Input1 style={styles.emojiIconStyle}>e</Input1>
                <Input1 style={styles.tagIconStyle}>@</Input1>
              </View>
            </View>
          </View>
        </BottomSheetModal>
      </View>
    );
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(HomeScreen);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  viewPager: {
    flex: 1,
  },
  headerContainerStyle: {
    alignItems: "center",

    justifyContent: "space-between",
    flexDirection: "row",
    height: viewport.height * 0.01,
  },
  contentContainerStyle: {
    paddingVertical: viewport.height * 0.03,
    paddingHorizontal: 15,
  },
  bottomView: { height: viewport.height * 0.5, paddingTop: 10 },
  itemSepatorStyle: { height: viewport.height * 0.01 },
  commentView: {
    flexDirection: "row",
    backgroundColor: "white",
    alignItems: "center",

    justifyContent: "space-between",
  },
  emojiIconStyle: {
    paddingStart: 20,
    paddingEnd: 5,
    fontSize: fontSizes.f5,
    letterSpacing: 0.35,
    color: colors.almostBlack,
  },
  primaryTextInputStyle: {
    width: viewport.width * 0.8,
    paddingLeft: 10,
    height: 50,
  },
  tagIconStyle: {
    paddingEnd: 18,
    fontSize: fontSizes.f5,
    letterSpacing: 0.35,
    color: colors.almostBlack,
  },
  btnView: { flexDirection: "row" },
  inputStyle: {
    fontSize: fontSizes.f5,
    fontFamily: "OpenSans",
    letterSpacing: 0.35,
    fontWeight: "300",
  },

  titleStyle: {
    paddingTop: 30,
    paddingHorizontal: 20,
    fontFamily: "OpenSans",
    fontSize: fontSizes.f5,
    fontWeight: "300",
    fontStyle: "normal",
    lineHeight: 22,
    letterSpacing: 0.35,
    color: colors.almostBlack,
  },
  doneBtnStyle: { borderRadius: 20, alignSelf: "center", marginBottom: 20 },
});
