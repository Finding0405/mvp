import { ScreenHeader } from "@components/headers";
import LeaderboardCardItem from "@components/leaderboarditem/LeaderboardCardItem";
import LeaderboardListItem from "@components/leaderboarditem/LeaderboardListItem";
import Switch from "@components/switch/switch";
import { ILeaderboardItem, leaderBoardModel } from "@mocks/LeaderBoardModel";
import { colors, fontSizes, viewport } from "@styles/theme";
import React from "react";
import {
  FlatList,
  RefreshControl,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-navigation";
import { connect } from "react-redux";
interface IProps {}
interface IState {
  loading: boolean; // user list loading
  isRefreshing: boolean; //for pull to refresh
  leaderboardItemList: Array<ILeaderboardItem>;
  isCardView: boolean;
}

export class LeaderboardScreen extends React.Component<IProps, IState> {
  state = {
    loading: false, // user list loading
    isRefreshing: false, //for pull to refresh
    leaderboardItemList: leaderBoardModel,
    isCardView: true,
  };

  private onRefresh = () => {
    this.setState({ isRefreshing: true }, () => {
      leaderBoardModel.push({
        id: 11,
        rank: 11,
        profileUrl:
          "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
        userName: "Akshay Ambaliya",
        viewsCount: "20k",
        votesCount: "30k",
        commentsCount: "50k",
      });
    }); // true isRefreshing flag for enable pull to refresh indicator
    this.setState({
      isRefreshing: false,
      leaderboardItemList: leaderBoardModel,
    });
  };

  private handleLoadMore = () => {
    var leaderBoardItem: Array<ILeaderboardItem> = this.state
      .leaderboardItemList;
    leaderBoardModel.map((item) => {
      leaderBoardItem.push(item);
    });

    this.setState({
      leaderboardItemList: leaderBoardItem,
    });
  };

  private separator = () => {
    return (
      <View
        style={[
          styles.itemSepatorStyle,
          { height: this.state.isCardView ? 0 : 1 },
        ]}
      />
    );
  };

  private headerComponent = () => {
    return (
      <View style={styles.headerStyle}>
        <Text style={styles.headerText}>VOTES</Text>
        <Text style={styles.headerText}>VIEWS</Text>
        <Text style={styles.headerText}>COMMENTS</Text>
      </View>
    );
  };

  private keyExtractor = (item, index) => index.toString();

  private onListTypeChange = (value) => {
    this.setState({
      isCardView: value,
    });
  };

  private renderListItem = ({ item, index }) =>
    this.state.isCardView ? (
      <LeaderboardCardItem
        id={item.id}
        rank={item.rank}
        profileUrl={item.profileUrl}
        userName={item.userName}
        commentsCount={item.commentsCount}
        viewsCount={item.viewsCount}
        votesCount={item.votesCount}
        backgroundImageUrl={item.profileUrl}
      />
    ) : (
      <LeaderboardListItem
        id={item.id}
        rank={item.rank}
        profileUrl={item.profileUrl}
        userName={item.userName}
        commentsCount={item.commentsCount}
        viewsCount={item.viewsCount}
        votesCount={item.votesCount}
      />
    );

  public render() {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar backgroundColor={colors.offWhiteBG} />
        <ScreenHeader
          headerCenterTitle="Today's Leaders"
          rightComponent={<View />}
          leftComponent={<View />}
          containerStyle={styles.header}
        />
        <View style={styles.tagSwitch}>
          <Text style={styles.tagTextStyle}>#Test</Text>
          <Switch onChange={this.onListTypeChange} />
        </View>
        {!this.state.isCardView && this.headerComponent()}
        <FlatList
          data={this.state.leaderboardItemList}
          refreshControl={
            <RefreshControl
              refreshing={this.state.isRefreshing}
              onRefresh={this.onRefresh}
            />
          }
          contentContainerStyle={styles.contentContainerStyle}
          ItemSeparatorComponent={this.separator}
          onEndReachedThreshold={0.5}
          onEndReached={this.handleLoadMore}
          renderItem={this.renderListItem}
          keyExtractor={this.keyExtractor}
        />
      </SafeAreaView>
    );
  }
}

export const mapStateToProps = (state: any) => {
  return {};
};

export const mapDispatchToProps = (dispatch: any) => {
  return {};
};

export default connect(mapStateToProps, mapDispatchToProps)(LeaderboardScreen);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.offWhiteBG,
  },
  header: {
    backgroundColor: colors.offWhiteBG,
  },
  tagSwitch: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: viewport.width * 0.05,
    alignItems: "center",
  },
  contentContainerStyle: {},
  itemSepatorStyle: {
    height: 1,
    backgroundColor: colors.lightGrey,
    marginVertical: 5,
    marginHorizontal: viewport.width * 0.05,
  },
  headerText: {
    fontFamily: "OpenSans",
    fontSize: fontSizes.f5,
    fontWeight: "normal",
    fontStyle: "normal",
    color: colors.black,
    width: viewport.width * 0.22,
    textAlign: "center",
  },
  headerStyle: {
    flexDirection: "row",
    justifyContent: "flex-end",
    paddingHorizontal: viewport.width * 0.05,
    paddingVertical: 10,
  },
  tagTextStyle: {
    fontFamily: "OpenSans",
    fontSize: fontSizes.f7,
    fontWeight: "normal",
    fontStyle: "normal",
    letterSpacing: 0.44,
    color: colors.black,
  },
});
