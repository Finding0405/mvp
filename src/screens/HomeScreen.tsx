import React from "react";
import {
  ScrollView,
  StyleSheet,
  View,
  Text,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
  Image,
  Button,
  StatusBar,
} from "react-native";
import { FlatGrid } from "react-native-super-grid";
import { connect } from "react-redux";

import { colors, viewport, fontSizes, spaces } from "@styles/theme";
import { AuthenticationService } from "@services/AuthenticationService";
import { ChallengeRepository } from "@repositories/Challenge";
import { ProfileRepository } from "@repositories/profile";

import { ModalHeader } from "@components/headers";

import CommentList from "@components/listItems/CommentList";

import OptionsPicker from "@components/modals/OptionsPickerModal";

import { PrimaryTextInput } from "@components/textInputs";
import { openShareModal } from "@utils/ShareUtil";
import Colors from "@constants/Colors";
import { BottomSheetModal } from "@components/modals";
import TagList from "@components/listItems/TagList";
import PrimaryButton from "@components/form/PrimaryButton";
import TagView from "@components/listItems/TagView";
import { PAGE_SIZE } from "@constants/config";
import { videoModal } from "@mocks/VideoModal";
import { commentModal, IComment, loadMoreList } from "@mocks/CommentModal";
import { tagModal, ITag } from "@mocks/TagModal";

import { ViewVideoComponents } from "@components/viewvideocomponent";
import ViewPager from "@react-native-community/viewpager";
import { ListItem } from "react-native-elements";

interface IProps {}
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

  public render() {
    console.log(" Redux auth token ", AuthenticationService.getAccessToken());
    const childRef = React.createRef();
    //console.log(" Redux auth token ", AuthenticationService.getAccessToken());
    // const filterArr = this.state.taggedData.filter(
    //   item => item.isSelected === true
    // );
    return (
      <ViewPager
        style={styles.viewPager}
        overScrollMode={"auto"}
        initialPage={0}
        orientation={"vertical"}
        onPageSelected={this.onPageSelected}
      >
        {/* <StatusBar translucent /> */}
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
                onCommentCountClick={() => {
                  console.log("onCommentClick");
                }}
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
                onSwipeLeft={() => {
                  console.log("Swipe Left called");
                }}
                onSwipeRight={() => {
                  console.log("Swipe Right called");
                }}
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
  flatGridStyle: { marginTop: 10, height: 450 },
  titleStyle: {
    paddingTop: 30,
    paddingHorizontal: 20,
    fontFamily: "OpenSans",
    fontSize: 16,
    fontWeight: "300",
    fontStyle: "normal",
    lineHeight: 22,
    letterSpacing: 0.35,
    color: colors.almostBlack,
  },
  doneBtnStyle: { borderRadius: 20, alignSelf: "center", marginBottom: 20 },
});
