import React from "react";
import {
  ScrollView,
  StyleSheet,
  View,
  Text,
  FlatList,
  TouchableOpacity,
  TouchableWithoutFeedback,
  RefreshControl,
  ActivityIndicator,
} from "react-native";
import { connect } from "react-redux";

import { colors, viewport, fontSizes, spaces } from "@styles/theme";
import { AuthenticationService } from "@services/AuthenticationService";
import { ChallengeRepository } from "@repositories/Challenge";
import { ProfileRepository } from "@repositories/profile";

import { ModalHeader } from "@components/headers";

import CommentList from "@components/listItems/CommentList";

import ChallengePicker from "@components/modals/ChallengePickerModal";

import { PrimaryTextInput } from "@components/textInputs";
import { openShareModal } from "@utils/ShareUtil";
import Colors from "@constants/Colors";
import { BottomSheetModal } from "@components/modals";

interface IComment {
  id: number;
  profileImage: string;
  userName: string;
  comment: string;
}
var CommentModal: Array<IComment> = [
  {
    id: 1,
    profileImage:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    userName: "Pooja",
    comment: "Nice work! Are we still on for the race Saturday? Let me know!",
  },
  {
    id: 2,
    profileImage:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    userName: "Akshay",
    comment: "Big gains since last week! Luv ya ",
  },
  {
    id: 3,
    profileImage:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    userName: "Mihir",
    comment: "Impressive work!",
  },
  {
    id: 4,
    profileImage:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    userName: "Girish",
    comment: "Great Picture! ",
  },
  {
    id: 5,
    profileImage:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    userName: "Pooja",
    comment: "Nice work! Are we still on for the race Saturday? Let me know!",
  },
  {
    id: 6,
    profileImage:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    userName: "Akshay",
    comment: "Big gains since last week! Luv ya ",
  },
  {
    id: 7,
    profileImage:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    userName: "Mihir",
    comment: "Impressive work!",
  },
  {
    id: 8,
    profileImage:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    userName: "Girish",
    comment: "Great Picture! ",
  },
  {
    id: 9,
    profileImage:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    userName: "Pooja",
    comment: "Nice work! Are we still on for the race Saturday? Let me know!",
  },
  {
    id: 10,
    profileImage:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    userName: "Akshay",
    comment: "Big gains since last week! Luv ya ",
  },
  {
    id: 11,
    profileImage:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    userName: "Mihir",
    comment: "Impressive work!",
  },
  {
    id: 12,
    profileImage:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    userName: "Girish",
    comment: "Great Picture! ",
  },
  {
    id: 13,
    profileImage:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    userName: "Pooja",
    comment: "Nice work! Are we still on for the race Saturday? Let me know!",
  },
  {
    id: 14,
    profileImage:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    userName: "Akshay",
    comment: "Big gains since last week! Luv ya ",
  },
  {
    id: 15,
    profileImage:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    userName: "Mihir",
    comment: "Impressive work!",
  },
  {
    id: 16,
    profileImage:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    userName: "Girish",
    comment: "Great Picture! ",
  },
  {
    id: 17,
    profileImage:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    userName: "Pooja",
    comment: "Nice work! Are we still on for the race Saturday? Let me know!",
  },
  {
    id: 18,
    profileImage:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    userName: "Akshay",
    comment: "Big gains since last week! Luv ya ",
  },
  {
    id: 19,
    profileImage:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    userName: "Mihir",
    comment: "Impressive work!",
  },
  {
    id: 20,
    profileImage:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    userName: "Girish",
    comment: "Great Picture! ",
  },
];

interface IProps {}
interface IState {
  isBottomSheetVisible: boolean;
  isShareModalVisible: boolean;
  textInputValue: string;
  loading: boolean; // user list loading
  isRefreshing: boolean; //for pull to refresh
  CommentModal: Array<IComment>;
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
    CommentModal: CommentModal,
  };
  renderFooter = () => {
    //it will show indicator at the bottom of the list when data is loading otherwise it returns null
    if (!this.state.loading) return null;
    return <ActivityIndicator />;
  };
  onRefresh = () => {
    console.log("refresh>>>");
    this.setState({ isRefreshing: true }, () => {
      CommentModal.push({
        id: 29,
        userName: "test",
        profileImage: "f",
        comment: "abc",
      });
    }); // true isRefreshing flag for enable pull to refresh indicator
    this.setState({ isRefreshing: false, CommentModal: CommentModal });
  };

  handleLoadMore = () => {
    var temp = [
      {
        id: 21,
        profileImage:
          "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
        userName: "Pooja",
        comment:
          "Nice work! Are we still on for the race Saturday? Let me know!",
      },
      {
        id: 22,
        profileImage:
          "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
        userName: "Akshay",
        comment: "Big gains since last week! Luv ya ",
      },
      {
        id: 23,
        profileImage:
          "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
        userName: "Mihir",
        comment: "Impressive work!",
      },
      {
        id: 24,
        profileImage:
          "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
        userName: "Girish",
        comment: "Great Picture! ",
      },
      {
        id: 25,
        profileImage:
          "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
        userName: "Pooja",
        comment:
          "Nice work! Are we still on for the race Saturday? Let me know!",
      },
      {
        id: 26,
        profileImage:
          "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
        userName: "Akshay",
        comment: "Big gains since last week! Luv ya ",
      },
      {
        id: 27,
        profileImage:
          "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
        userName: "Mihir",
        comment: "Impressive work!",
      },
      {
        id: 28,
        profileImage:
          "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
        userName: "Girish",
        comment: "Great Picture! ",
      },
    ];

    var commentArr: Array<IComment> = this.state.CommentModal;
    temp.map((item) => {
      commentArr.push(item);
    });

    this.setState({
      CommentModal: commentArr,
    });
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
    //     onPressHandler: () => console.log("Share Challenge"),
    //   },
    //   {
    //     key: index++,
    //     label: "Leave Challenge",
    //     onPressHandler: () => console.log("Leave Challenge"),
    //   },
    // ];
    const childRef = React.createRef();
    //console.log(" Redux auth token ", AuthenticationService.getAccessToken());

    return (
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <TouchableOpacity
          onPress={() => {
            openShareModal({
              title: "Share",
              message: "Test",
              url: "https://awesome.contents.com/",
            });
          }}
        >
          <Text>Share</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            this.setState({ isBottomSheetVisible: true });
          }}
        >
          <Text>CommentView</Text>
        </TouchableOpacity>

        <ChallengePicker data={this.data}>
          <Text>More Expand</Text>
        </ChallengePicker>

        <BottomSheetModal
          maxHeight={viewport.height * 0.66}
          isModalVisible={this.state.isBottomSheetVisible}
          dismiss={() => this.setState({ isBottomSheetVisible: false })}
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
            onRightIconPressed={() => {
              this.setState({
                isBottomSheetVisible: false,
              });
            }}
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
              ItemSeparatorComponent={() => (
                <View style={styles.itemSepatorStyle} />
              )}
              onEndReached={this.handleLoadMore}
              renderItem={({ item, index }) => <CommentList item={item} />}
            />
            <View style={styles.commentView}>
              <PrimaryTextInput
                placeholderTextColor={colors.grey9}
                inputStyle={styles.inputStyle}
                containerStyle={styles.primaryTextInputStyle}
                placeholder={"Add a comment..."}
                getFinalValue={() => {}}
              />
              {/* <View style={styles.btnView}> */}
              <Text style={styles.emojiIconStyle}>e</Text>
              <Text style={styles.tagIconStyle}>@</Text>
              {/* </View> */}
            </View>
          </View>
        </BottomSheetModal>
      </ScrollView>
    );
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(HomeScreen);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundGray,
  },
  headerContainerStyle: {
    alignItems: "center",

    justifyContent: "space-between",
    flexDirection: "row",
    height: viewport.height * 0.03,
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
});
