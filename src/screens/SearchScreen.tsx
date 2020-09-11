import SearchBarComponent from "@components/searchBar/SearchBar";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { colors, viewport } from "@styles/theme";
import React from "react";
import { StatusBar, StyleSheet, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-navigation";
import { connect } from "react-redux";
import { UserListScreen } from "./UserListScreen";
import ListContainer from "@components/containers/ListContainer";
import { Back } from "@assets/images";

const Tab = createMaterialTopTabNavigator();
interface IProps {}
interface IState {
  loading: boolean; // user list loading
  isRefreshing: boolean; //for pull to refresh
  searchTxt: string;
}

export const mapStateToProps = (state: any) => {
  return {};
};

export const mapDispatchToProps = (dispatch: any) => {
  return {};
};

export class UserSearchScreen extends React.Component<IProps, IState> {
  state = {
    loading: false, // user list loading
    isRefreshing: false, //for pull to refresh
    searchTxt: "",
  };

  onSearchChange = (value) => {
    this.setState({
      searchTxt: value,
    });
  };

  public render() {
    return (
      <ListContainer containerStyle={styles.container}>
        <StatusBar backgroundColor={colors.offWhiteBG} />
        <View style={styles.searchBarView}>
          <TouchableOpacity>
            <Back />
          </TouchableOpacity>
          <SearchBarComponent
            placeholder={"Search"}
            containerStyle={styles.searchContainerStyle}
            value={this.state.searchTxt}
            onChangeText={this.onSearchChange}
          />
        </View>
        <SearchTab />
      </ListContainer>
    );
  }
}

function SearchTab() {
  return (
    <Tab.Navigator
      tabBarOptions={{
        style: { backgroundColor: colors.nWhite.offWhiteBG },
      }}
    >
      <Tab.Screen name="Challenges" component={UserListScreen} />
      <Tab.Screen name="Users" component={UserListScreen} />
    </Tab.Navigator>
  );
}
export default connect(mapStateToProps, mapDispatchToProps)(UserSearchScreen);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.offWhiteBG,
  },
  searchContainerStyle: {
    width: viewport.width * 0.85,
    padding: 0,
  },
  searchBarView: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: viewport.width * 0.03,
  },
});
