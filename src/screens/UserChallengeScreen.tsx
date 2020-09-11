import ListContainer from "@components/containers/ListContainer";
import ViewChallengeList from "@components/listItems/ViewChallengeList";
import {
  ChallengesMock,
  IChallenge,
  loadMoreList,
} from "@mocks/ChallengesMock";
import { colors } from "@styles/theme";
import React from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { connect } from "react-redux";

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

export class UserChallengeScreen extends React.Component<IProps, IState> {
  public constructor(props) {
    super(props);
  }

  handleLoadMore = () => {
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
  private itemSeparator = () => <View style={styles.dividerView} />;
  private renderChallenges = ({ index, item }) => (
    <ViewChallengeList item={item} />
  );
  public render() {
    return (
      <ListContainer>
        <FlatList
          keyExtractor={this.keyExtractor}
          data={this.state.data}
          ItemSeparatorComponent={this.itemSeparator}
          renderItem={this.renderChallenges}
          onEndReachedThreshold={0.5}
          onEndReached={this.handleLoadMore}
        />
      </ListContainer>
    );
  }
}

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(UserChallengeScreen);

const styles = StyleSheet.create({
  dividerView: {
    height: 2,
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: colors.gray,
    marginVertical: 10,
  },
});
