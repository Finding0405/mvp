import UserSearchItem from "@components/userSearch/UserSearchItem";
import { IUserSearch, UserSearchModel } from "@mocks/UserSearchModal";
import { colors, fontSizes, viewport } from "@styles/theme";
import React from "react";
import { FlatList, RefreshControl, StyleSheet, View } from "react-native";
import { connect } from "react-redux";

interface IProps {}
interface IState {
  loading: boolean; // user list loading
  isRefreshing: boolean; //for pull to refresh
  userList: Array<IUserSearch>;
}

export const mapStateToProps = (state: any) => {
  return {};
};

export const mapDispatchToProps = (dispatch: any) => {
  return {};
};

export class UserListScreen extends React.Component<IProps, IState> {
  state = {
    loading: false, // user list loading
    isRefreshing: false, //for pull to refresh
    userList: UserSearchModel,
  };

  private onRefresh = () => {
    this.setState({ isRefreshing: true }, () => {
      UserSearchModel.push({
        id: 11,
        profileUrl:
          "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
        userName: "Akshay Ambaliya",
        challengesCount: "2300",
        voteCount: "2300",
      });
    }); // true isRefreshing flag for enable pull to refresh indicator
    this.setState({ isRefreshing: false, userList: UserSearchModel });
  };

  private handleLoadMore = () => {
    console.log("AddMore");
    var userList: Array<IUserSearch> = this.state.userList;
    userList.map((item) => {
      userList.push(item);
    });

    this.setState({
      userList: userList,
    });
  };

  private separator = () => {
    return <View style={styles.itemSepatorStyle} />;
  };

  private keyExtractor = (item, index) => index.toString();

  private renderItem = ({ item, index }) => (
    <UserSearchItem
      id={item.id}
      userName={item.userName}
      profileUrl={item.profileUrl}
      voteCount={item.voteCount}
      challengesCount={item.challengesCount}
      onPress={() => {}}
    />
  );

  public render() {
    return (
      <View style={styles.container}>
        <FlatList
          data={this.state.userList}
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
          renderItem={this.renderItem}
          keyExtractor={this.keyExtractor}
        />
      </View>
    );
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(UserListScreen);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.offWhiteBG,
    paddingTop: 10,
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
    height: 0,
    backgroundColor: colors.lightGrey,
    marginVertical: 10,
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
