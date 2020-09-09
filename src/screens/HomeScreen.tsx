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
} from "react-native";
import { FlatGrid } from "react-native-super-grid";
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
import TagList from "@components/listItems/TagList";
import PrimaryButton from "@components/form/PrimaryButton";
import TagView from "@components/listItems/TagView";
import { PAGE_SIZE } from "@constants/config";

import { ViewVideoComponents } from "@components/viewvideocomponent";
import ViewPager from "@react-native-community/viewpager";
import { ChallengeDeadline } from "@components/challengeDeadline";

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
interface ITag {
  id: number;
  tag: string;
  image: string;
  isSelected: boolean;
}
var tagData: Array<ITag> = [
  {
    id: 1,
    tag: "DANCING",
    image:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    isSelected: false,
  },
  {
    id: 2,
    tag: "HIKING",
    image:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    isSelected: false,
  },
  {
    id: 3,
    tag: "SINGING",
    image:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    isSelected: false,
  },
  {
    id: 4,
    tag: "DANCING",
    image:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    isSelected: false,
  },
  {
    id: 5,
    tag: "BAKING",
    image:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    isSelected: false,
  },
  {
    id: 6,
    tag: "CROSSFIT",
    image:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    isSelected: false,
  },
  {
    id: 7,
    tag: "KITTENS",
    image:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    isSelected: false,
  },
  {
    id: 8,
    tag: "DANCING",
    image:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    isSelected: false,
  },
  {
    id: 9,
    tag: "WEIGHTS",
    image:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    isSelected: false,
  },
  {
    id: 10,
    tag: "BALLET",
    image:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    isSelected: false,
  },
  {
    id: 11,
    tag: "RUNNING",
    image:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    isSelected: false,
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
interface IVideo {
  videoUrl: string;
  posterImage: string;
  userName: string;
  commentCount: string;
  playCount: string;
  voteCount: string;
  profileUrl: string;
}
const videos: Array<IVideo> = [
  {
    videoUrl:
      "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    posterImage:
      "https://upload.wikimedia.org/wikipedia/commons/c/c5/Big_buck_bunny_poster_big.jpg",
    userName: "UserName",
    commentCount: "300",
    playCount: "200",
    voteCount: "200",
    profileUrl:
      "https://cdn.fastly.picmonkey.com/contentful/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=800&h=661&q=70&fm=webp",
  },
  {
    videoUrl:
      "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    posterImage:
      "https://upload.wikimedia.org/wikipedia/commons/c/c5/Big_buck_bunny_poster_big.jpg",
    userName: "UserName",
    commentCount: "300",
    playCount: "200",
    voteCount: "200",
    profileUrl:
      "https://cdn.fastly.picmonkey.com/contentful/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=800&h=661&q=70&fm=webp",
  },
  {
    videoUrl:
      "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    posterImage:
      "https://upload.wikimedia.org/wikipedia/commons/c/c5/Big_buck_bunny_poster_big.jpg",
    userName: "UserName",
    commentCount: "300",
    playCount: "200",
    voteCount: "200",
    profileUrl:
      "https://cdn.fastly.picmonkey.com/contentful/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=800&h=661&q=70&fm=webp",
  },
  {
    videoUrl:
      "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    posterImage:
      "https://upload.wikimedia.org/wikipedia/commons/c/c5/Big_buck_bunny_poster_big.jpg",
    userName: "UserName",
    commentCount: "300",
    playCount: "200",
    voteCount: "200",
    profileUrl:
      "https://cdn.fastly.picmonkey.com/contentful/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=800&h=661&q=70&fm=webp",
  },
  {
    videoUrl:
      "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    posterImage:
      "https://upload.wikimedia.org/wikipedia/commons/c/c5/Big_buck_bunny_poster_big.jpg",
    userName: "UserName",
    commentCount: "300",
    playCount: "200",
    voteCount: "200",
    profileUrl:
      "https://cdn.fastly.picmonkey.com/contentful/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=800&h=661&q=70&fm=webp",
  },
  {
    videoUrl:
      "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    posterImage:
      "https://upload.wikimedia.org/wikipedia/commons/c/c5/Big_buck_bunny_poster_big.jpg",
    userName: "UserName",
    commentCount: "300",
    playCount: "200",
    voteCount: "200",
    profileUrl:
      "https://cdn.fastly.picmonkey.com/contentful/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=800&h=661&q=70&fm=webp",
  },
  {
    videoUrl:
      "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    posterImage:
      "https://upload.wikimedia.org/wikipedia/commons/c/c5/Big_buck_bunny_poster_big.jpg",
    userName: "UserName",
    commentCount: "300",
    playCount: "200",
    voteCount: "200",
    profileUrl:
      "https://cdn.fastly.picmonkey.com/contentful/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=800&h=661&q=70&fm=webp",
  },
  {
    videoUrl:
      "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    posterImage:
      "https://upload.wikimedia.org/wikipedia/commons/c/c5/Big_buck_bunny_poster_big.jpg",
    userName: "UserName",
    commentCount: "300",
    playCount: "200",
    voteCount: "200",
    profileUrl:
      "https://cdn.fastly.picmonkey.com/contentful/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=800&h=661&q=70&fm=webp",
  },
];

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
    taggedData: tagData,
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
    const filterArr = this.state.taggedData.filter(
      (item) => item.isSelected === true
    );
    return (
      <ScrollView showsVerticalScrollIndicator={false}>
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
        <TouchableOpacity
          onPress={() => {
            this.setState({ isSelectTagModalVisible: true });
          }}
        >
          <Text>Select Tag</Text>
        </TouchableOpacity>

        <ChallengePicker data={this.data}>
          <Text>More Expand</Text>
        </ChallengePicker>

<ChallengeDeadline deadlineTime={1599656852000} onFinish={()=>{}} />

        <FlatList
          horizontal={true}
          data={filterArr}
          showsHorizontalScrollIndicator={false}
          ItemSeparatorComponent={() => (
            <View style={{ paddingHorizontal: 5 }} />
          )}
          renderItem={({ index, item }) => (
            <TagView
              item={item}
              onTagRemoveClick={() => {
                const updatedTaggedData = this.state.taggedData;
                const tempTaggedData = updatedTaggedData.map((tagItem) => {
                  if (tagItem.id === item.id) {
                    tagItem.isSelected = false;
                  }
                  return tagItem;
                });

                this.setState({
                  taggedData: tempTaggedData,
                });
              }}
            />
          )}
        />
        <BottomSheetModal
          maxHeight={viewport.height * 0.86}
          isModalVisible={this.state.isSelectTagModalVisible}
          dismiss={() => this.setState({ isSelectTagModalVisible: false })}
        >
          <ModalHeader
            headerCenterTitle="Select Tags"
            rightComponent={<View />}
            containerStyle={[
              styles.headerContainerStyle,
              {
                backgroundColor: colors.sheetBackground,
              },
            ]}
            onRightIconPressed={() => {
              this.setState({
                isSelectTagModalVisible: false,
              });
            }}
          />

          <Text style={styles.titleStyle}>
            Choose up to 10 tags to categorize your Challenge.
          </Text>
          <FlatGrid
            horizontal={true}
            style={styles.flatGridStyle}
            showsHorizontalScrollIndicator={false}
            spacing={20}
            data={this.state.taggedData}
            renderItem={({ index, item }) => (
              <TagList
                item={item}
                onTagClick={() => {
                  const updatedTaggedData = this.state.taggedData;

                  updatedTaggedData[index].isSelected = !updatedTaggedData[
                    index
                  ].isSelected;
                  var isOneChecked = false;
                  for (var i = 0; i < updatedTaggedData.length; i++) {
                    if (updatedTaggedData[i].isSelected === true) {
                      isOneChecked = true;
                      break;
                    }
                  }
                  this.setState({
                    taggedData: updatedTaggedData,
                    isOneSelected: isOneChecked,
                  });
                }}
              />
            )}
          />
          <PrimaryButton
            title={"Done"}
            textStyles={{
              color: this.state.isOneSelected ? colors.white : colors.grey9,
            }}
            onPress={() => {
              this.setState({
                isBottomSheetVisible: false,
              });
            }}
            customStyles={{
              backgroundColor: this.state.isOneSelected
                ? colors.rizeBlue
                : colors.veryLightPink,
              borderRadius: 20,
              alignSelf: "center",
              marginBottom: 20,
            }}
          />
        </BottomSheetModal>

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
              <View style={styles.btnView}>
                <Text style={styles.emojiIconStyle}>e</Text>
                <Text style={styles.tagIconStyle}>@</Text>
              </View>
            </View>
          </View>
        </BottomSheetModal>
      </ScrollView>
      //   <ViewPager style={styles.viewPager} overScrollMode={'auto'} initialPage={0} orientation={'vertical'} onPageSelected={this.onPageSelected}>
      //   <StatusBar translucent />
      //   {videos.map((item, index) => {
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
      //             console.log("onCommentClick")
      //           }}
      //           onPlayCountClick={() => {
      //             console.log("onPlayCount")
      //           }}
      //           onVoteCountClick={() => {
      //             console.log("onVoteCount")
      //           }}
      //           onProfileClick={() => {
      //             console.log("onProfileClick")
      //           }}
      //           onVideoEnd={() => {

      //           }}
      //         />

      //       </View>)
      //   })}
      // </ViewPager>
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
