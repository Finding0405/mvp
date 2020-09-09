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
  Alert,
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
import DatePicker from "@components/datetimepicker/DateTimePicker";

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
  onRefresh = () => {
    console.log("refresh>>>");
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

  handleLoadMore = () => {
    var commentArr: Array<IComment> = this.state.CommentModal;
    loadMoreList.map((item) => {
      commentArr.push(item);
    });

    this.setState({
      CommentModal: commentArr,
    });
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

  data = [
    {
      key: 1,
      label: "Share",
      onPressHandler: () =>
        openShareModal({
          title: "Share",
          message: "Test",
          url: "https://awesome.contents.com/",
        }),
    },
    {
      key: 2,
      label: "Report",
      onPressHandler: () =>
        openShareModal({
          title: "Report",
          message: "Test",
          url: "https://awesome.contents.com/",
        }),
    },
  ];

  joinChallengeClick = () => {
    Alert.alert("join");
  };
  shareChallengeClick = () => {
    Alert.alert("share");
  };
  reportChallengeClick = () => {
    Alert.alert("report");
  };
  createVideoClick = () => {
    Alert.alert("create");
  };
  uploadVideoClick = () => {
    Alert.alert("upload");
  };
  leaveChallengeClick = () => {
    Alert.alert("leave");
  };
  editChallengeClick = () => {
    Alert.alert("edit");
  };
  deleteChallengeClick = () => {
    Alert.alert("delete");
  };

  visitor = [
    {
      key: 1,
      label: "Join Challenge",
      onPressHandler: this.joinChallengeClick,
    },
    {
      key: 2,
      label: "Share Challenge",
      onPressHandler: this.shareChallengeClick,
    },
    {
      key: 3,
      label: "Report Challenge",
      onPressHandler: this.reportChallengeClick,
    },
  ];

  participant = [
    {
      key: 1,
      label: "Create Video",
      onPressHandler: this.createVideoClick,
    },
    {
      key: 2,
      label: "Upload Video",
      onPressHandler: this.uploadVideoClick,
    },
    {
      key: 3,
      label: "Share Challenge",
      onPressHandler: this.shareChallengeClick,
    },
    {
      key: 4,
      label: " Leave Challenge",
      onPressHandler: this.leaveChallengeClick,
    },
  ];
  creator = [
    {
      key: 1,
      label: "Edit Challenge",
      onPressHandler: this.editChallengeClick,
    },
    {
      key: 2,
      label: "Create Video",
      onPressHandler: this.createVideoClick,
    },
    {
      key: 3,
      label: "Upload Video",
      onPressHandler: this.uploadVideoClick,
    },
    {
      key: 4,
      label: "Delete Challenge",
      onPressHandler: this.deleteChallengeClick,
    },
  ];

  onCloseSheet = () => {
    this.setState({ isSelectTagModalVisible: false });
  };
  onOpenSheet = () => {
    this.setState({ isSelectTagModalVisible: true });
  };
  public render() {
    console.log(" Redux auth token ", AuthenticationService.getAccessToken());

    // const data = [
    //   {
    //     key: index++,
    //     label: "Create Video",
    //     onPressHandler: () => console.log("Create Video"),
    //   },
    //   {
    //     key: index++,
    //     label: "Upload Video",
    //     onPressHandler: () => console.log("Upload Video"),
    //   },
    //   {
    //     key: index++,
    //     label: "Share Challenge",
    //     onPressHandler: onShareClick,
    //   },
    //   {
    //     key: index++,
    //     label: "Leave Challenge",
    //     onPressHandler: () => console.log("Leave Challenge"),
    //   },
    // ];
    const childRef = React.createRef();
    //console.log(" Redux auth token ", AuthenticationService.getAccessToken());
    const filterArr = this.state.taggedData.filter(
      (item) => item.isSelected === true
    );

    return (
      <View style={{ marginTop: 40, alignSelf: "center" }}>
        <OptionsPicker data={this.data}>
          <Text>More Expand</Text>
        </OptionsPicker>
        <OptionsPicker data={this.visitor}>
          <Text>Visitors</Text>
        </OptionsPicker>
        <OptionsPicker data={this.participant}>
          <Text>participant</Text>
        </OptionsPicker>
        <OptionsPicker data={this.creator}>
          <Text>Creator</Text>
        </OptionsPicker>
        <TouchableOpacity onPress={this.onOpenSheet}>
          <Text>New Challenge Popup</Text>
        </TouchableOpacity>

        <BottomSheetModal
          maxHeight={viewport.height * 0.86}
          isModalVisible={this.state.isSelectTagModalVisible}
          dismiss={this.onCloseSheet}
        >
          <ModalHeader
            headerCenterTitle="Congratulations!"
            leftComponent={<View />}
            containerStyle={[
              styles.headerContainerStyle,
              {
                backgroundColor: colors.sheetBackground,
              },
            ]}
            onRightIconPressed={this.onCloseSheet}
          />
          <View style={styles.bottomSheetView}>
            <Text style={styles.infoView}>Your challenge has been posted.</Text>
            <Text style={styles.msgView}>
              Copy the link below to invite people to view and participate in
              your challenge.
            </Text>
            <Text style={styles.copyLinkView}>Copy Link</Text>
            <PrimaryButton
              title={"Add a Video"}
              textStyles={styles.videoBtnView}
              customStyles={styles.videoBtnCustomStyle}
              onPress={() => {}}
            />
            <PrimaryButton
              title={"View Challenge"}
              textStyles={styles.viewChallengeBtnStyle}
              customStyles={styles.viewChallengeCustomStyle}
              onPress={() => {}}
            />
          </View>
        </BottomSheetModal>
      </View>
      // <View>
      //   <OptionsPicker data={this.data}>
      //     <Text>More Expand</Text>
      //   </OptionsPicker>
      // </View>
      //<ScrollView showsVerticalScrollIndicator={false}>
      //   <TouchableOpacity
      //     onPress={() => {
      //       openShareModal({
      //         title: "Share",
      //         message: "Test",
      //         url: "https://awesome.contents.com/",
      //       });
      //     }}
      //   >
      //     <Text>Share</Text>
      //   </TouchableOpacity>
      //   <TouchableOpacity
      //     onPress={() => {
      //       this.setState({ isBottomSheetVisible: true });
      //     }}
      //   >
      //     <Text>CommentView</Text>
      //   </TouchableOpacity>
      //   <TouchableOpacity
      //     onPress={() => {
      //       this.setState({ isSelectTagModalVisible: true });
      //     }}
      //   >
      //     <Text>Select Tag</Text>
      //   </TouchableOpacity>

      //   <FlatList
      //     horizontal={true}
      //     data={filterArr}
      //     showsHorizontalScrollIndicator={false}
      //     ItemSeparatorComponent={() => (
      //       <View style={{ paddingHorizontal: 5 }} />
      //     )}
      //     renderItem={({ index, item }) => (
      //       <TagView
      //         item={item}
      //         onTagRemoveClick={() => {
      //           const updatedTaggedData = this.state.taggedData;
      //           const tempTaggedData = updatedTaggedData.map((tagItem) => {
      //             if (tagItem.id === item.id) {
      //               tagItem.isSelected = false;
      //             }
      //             return tagItem;
      //           });

      //           this.setState({
      //             taggedData: tempTaggedData,
      //           });
      //         }}
      //       />
      //     )}
      //   />
      //   <BottomSheetModal
      //     maxHeight={viewport.height * 0.86}
      //     isModalVisible={this.state.isSelectTagModalVisible}
      //     dismiss={() => this.setState({ isSelectTagModalVisible: false })}
      //   >
      //     <ModalHeader
      //       headerCenterTitle="Select Tags"
      //       rightComponent={<View />}
      //       containerStyle={[
      //         styles.headerContainerStyle,
      //         {
      //           backgroundColor: colors.sheetBackground,
      //         },
      //       ]}
      //       onRightIconPressed={() => {
      //         this.setState({
      //           isSelectTagModalVisible: false,
      //         });
      //       }}
      //     />

      //     <Text style={styles.titleStyle}>
      //       Choose up to 10 tags to categorize your Challenge.
      //     </Text>
      //     <FlatGrid
      //       horizontal={true}
      //       style={styles.flatGridStyle}
      //       showsHorizontalScrollIndicator={false}
      //       spacing={20}
      //       data={this.state.taggedData}
      //       renderItem={({ index, item }) => (
      //         <TagList
      //           item={item}
      //           onTagClick={() => {
      //             const updatedTaggedData = this.state.taggedData;

      //             updatedTaggedData[index].isSelected = !updatedTaggedData[
      //               index
      //             ].isSelected;
      //             var isOneChecked = false;
      //             for (var i = 0; i < updatedTaggedData.length; i++) {
      //               if (updatedTaggedData[i].isSelected === true) {
      //                 isOneChecked = true;
      //                 break;
      //               }
      //             }
      //             this.setState({
      //               taggedData: updatedTaggedData,
      //               isOneSelected: isOneChecked,
      //             });
      //           }}
      //         />
      //       )}
      //     />
      //     <PrimaryButton
      //       title={"Done"}
      //       textStyles={{
      //         color: this.state.isOneSelected ? colors.white : colors.grey9,
      //       }}
      //       onPress={() => {
      //         this.setState({
      //           isBottomSheetVisible: false,
      //         });
      //       }}
      //       customStyles={{
      //         backgroundColor: this.state.isOneSelected
      //           ? colors.rizeBlue
      //           : colors.veryLightPink,
      //         borderRadius: 20,
      //         alignSelf: "center",
      //         marginBottom: 20,
      //       }}
      //     />
      //   </BottomSheetModal>

      //   <BottomSheetModal
      //     maxHeight={viewport.height * 0.66}
      //     isModalVisible={this.state.isBottomSheetVisible}
      //     dismiss={() => this.setState({ isBottomSheetVisible: false })}
      //   >
      //     <ModalHeader
      //       leftComponent={<View />}
      //       headerCenterTitle="Comments"
      //       containerStyle={[
      //         styles.headerContainerStyle,
      //         {
      //           backgroundColor: colors.sheetBackground,
      //         },
      //       ]}
      //       onRightIconPressed={() => {
      //         this.setState({
      //           isBottomSheetVisible: false,
      //         });
      //       }}
      //     />

      //     <View style={styles.bottomView}>
      //       <FlatList
      //         data={this.state.CommentModal}
      //         refreshControl={
      //           <RefreshControl
      //             refreshing={this.state.isRefreshing}
      //             onRefresh={this.onRefresh}
      //           />
      //         }
      //         ListFooterComponent={this.renderFooter}
      //         contentContainerStyle={styles.contentContainerStyle}
      //         ItemSeparatorComponent={() => (
      //           <View style={styles.itemSepatorStyle} />
      //         )}
      //         onEndReached={this.handleLoadMore}
      //         renderItem={({ item, index }) => <CommentList item={item} />}
      //       />
      //       <View style={styles.commentView}>
      //         <PrimaryTextInput
      //           placeholderTextColor={colors.grey9}
      //           inputStyle={styles.inputStyle}
      //           containerStyle={styles.primaryTextInputStyle}
      //           placeholder={"Add a comment..."}
      //           getFinalValue={() => {}}
      //         />
      //         <View style={styles.btnView}>
      //           <Text style={styles.emojiIconStyle}>e</Text>
      //           <Text style={styles.tagIconStyle}>@</Text>
      //         </View>
      //       </View>
      //     </View>
      //   </BottomSheetModal>
      // </ScrollView>
      // <ViewPager
      //   style={styles.viewPager}
      //   overScrollMode={"auto"}
      //   initialPage={0}
      //   orientation={"vertical"}
      //   onPageSelected={this.onPageSelected}
      // >
      //   <StatusBar translucent />
      //   {videoModal.map((item, index) => {
      //     return (
      //       <View key={index} style={styles.container}>
      //         <ViewVideoComponents
      //           isPlay={this.state.selectedIndex === index ? true : false}
      //           videoUrl={item.videoUrl}
      //           posterImage={item.posterImage}
      //           userName={item.userName}
      //           commentCount={item.commentCount}
      //           playCount={item.playCount}
      //           voteCount={item.voteCount}
      //           profileUrl={item.profileUrl}
      //           onCommentCountClick={() => {
      //             console.log("onCommentClick");
      //           }}
      //           onPlayCountClick={() => {
      //             console.log("onPlayCount");
      //           }}
      //           onVoteCountClick={() => {
      //             console.log("onVoteCount");
      //           }}
      //           onProfileClick={() => {
      //             console.log("onProfileClick");
      //           }}
      //           onVideoEnd={() => {}}
      //         />
      //       </View>
      //     );
      //   })}
      // </ViewPager>
      // <DatePicker isVisible={true} onChange={onChange} />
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
  bottomSheetView: {
    marginBottom: 20,

    justifyContent: "center",
    alignContent: "center",
    paddingHorizontal: viewport.width * 0.05,
  },
  infoView: {
    fontSize: 16,
    fontWeight: "normal",
    fontStyle: "normal",
    letterSpacing: 0.35,
    color: colors.black,
    paddingBottom: 20,
    paddingTop: 40,
  },
  msgView: {
    fontSize: 16,
    fontWeight: "300",
    fontStyle: "normal",
    lineHeight: 22,
    letterSpacing: 0.35,
    color: colors.black,
    paddingBottom: 20,
  },
  copyLinkView: {
    fontSize: 16,
    fontWeight: "300",
    fontStyle: "normal",
    letterSpacing: 0.35,
    color: colors.rizeBlue,
    paddingBottom: 20,
  },
  videoBtnView: {
    fontSize: 24,
    fontWeight: "normal",
    fontStyle: "normal",
    letterSpacing: 0.53,
    textAlign: "center",
    paddingTop: 5,
    color: colors.white,
  },
  videoBtnCustomStyle: {
    borderColor: colors.rizeBlue,
    backgroundColor: colors.rizeBlue,
    borderRadius: 20,
    alignSelf: "center",
    width: viewport.width * 0.9,
    height: 64,
  },
  viewChallengeBtnStyle: {
    fontFamily: "OpenSans",
    fontSize: 24,
    fontWeight: "normal",
    fontStyle: "normal",
    letterSpacing: 0.53,
    paddingTop: 5,

    color: colors.rizeBlue,
  },
  viewChallengeCustomStyle: {
    backgroundColor: colors.offWhiteBG,
    borderColor: colors.rizeBlue,
    borderRadius: 20,
    borderWidth: 2,
    alignSelf: "center",
    marginBottom: 10,
    marginTop: 20,
    width: viewport.width * 0.9,
    height: 64,
  },
});
