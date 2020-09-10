import React from "react";
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
} from "react-native";
import { connect } from "react-redux";
import {
  VESDK,
  VideoEditorModal,
  Configuration,
} from "react-native-videoeditorsdk";
import auth, { FirebaseAuthTypes } from "@react-native-firebase/auth";
import { colors } from "@styles/theme";
import { RouteNames } from "@navigation/routes";
import { ChallengesMock, IChallenge } from "@mocks/ChallengesMock";
import ViewChallengeList from "@components/listItems/ViewChallengeList";
import { Logger } from "@utils/Logger";
import { FlatList } from "react-native-gesture-handler";

export const loadMoreList: Array<IChallenge> = [
  {
    id: 6,
    imageUri:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    hashTag: "#Crossfit6",
    challengeName: "Ropes Challenge",
    totalChallenge: 502,
    completedChallenge: 99,
    votes: 678,
    comments: 101,
    playCount: 100,
    postedDay: "1 day",
  },
  {
    id: 7,
    imageUri:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    hashTag: "#Dancing7",
    challengeName: "Brooklyn Shuffle",
    totalChallenge: 502,
    completedChallenge: 99,
    votes: 678,
    comments: 101,
    playCount: 100,
    postedDay: "1 day",
  },
  {
    id: 8,
    imageUri:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    hashTag: "#Crossfit8",
    challengeName: "Ropes Challenge",
    totalChallenge: 502,
    completedChallenge: 99,
    votes: 678,
    comments: 101,
    playCount: 100,
    postedDay: "1 day",
  },
  {
    id: 9,
    imageUri:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    hashTag: "#Crossfit9",
    challengeName: "Ropes Challenge",
    totalChallenge: 502,
    completedChallenge: 99,
    votes: 678,
    comments: 101,
    playCount: 100,
    postedDay: "1 day",
  },
  {
    id: 10,
    imageUri:
      "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
    hashTag: "#Crossfit10",
    challengeName: "Ropes Challenge",
    totalChallenge: 502,
    completedChallenge: 99,
    votes: 678,
    comments: 101,
    playCount: 100,
    postedDay: "1 day",
  },
];
interface IProps {
  navigation: any;
}
interface IState {}

export const mapStateToProps = (state: any) => {
  return {};
};

export const mapDispatchToProps = (dispatch: any) => {
  return {};
};

export class ChallengeDummyScreen extends React.Component<IProps, IState> {
  public constructor(props) {
    super(props);
  }

  private navigateTo = () => {
    this.props.navigation.navigate(RouteNames.getStarted);
  };

  private signOut = () => {
    auth().signOut();
  };
  handleLoadMore = () => {
    Logger.log("Called>>>>");
    var tempArr: Array<IChallenge> = this.state.data;
    loadMoreList.map((item) => {
      tempArr.push(item);
    });

    this.setState({
      data: tempArr,
    });
  };
  keyExtractor = (item, index) => index.toString();
  state = {
    data: ChallengesMock,
  };
  public render() {
    return (
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View>
          <FlatList
            keyExtractor={this.keyExtractor}
            data={this.state.data}
            ItemSeparatorComponent={() => <View style={styles.dividerView} />}
            renderItem={({ index, item }) => <ViewChallengeList item={item} />}
            onEndReached={this.handleLoadMore}
          />
        </View>
      </ScrollView>
    );
  }
}

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(ChallengeDummyScreen);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundGray,
  },
  dividerView: {
    height: 2,
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: colors.gray,
    marginVertical: 10,
  },
});
