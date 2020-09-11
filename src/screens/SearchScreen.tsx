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
    StatusBar
} from "react-native";
import { FlatGrid } from "react-native-super-grid";
import { connect } from "react-redux";

import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { colors, viewport, fontSizes, spaces } from "@styles/theme";

import { ModalHeader, ScreenHeader } from "@components/headers";
import { SafeAreaView } from "react-navigation";
import { UserSearchModel, IUserSearch } from "@mocks/UserSearchModal";
import UserSearchItem from "@components/userSearch/UserSearchItem";
import { UserListScreen } from "./UserListScreen";
import SearchBarComponent from "@components/searchBar/SearchBar";
import Back from '../assets/img/back.svg'
import { CommonImage } from "@components/images";
import { googleLogo } from "@assets/images";
const Tab = createMaterialTopTabNavigator();
interface IProps { }
interface IState {
    loading: boolean; // user list loading
    isRefreshing: boolean; //for pull to refresh
    searchTxt: string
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
        searchTxt: ''
    };

    onSearchChange = (value) => {
        this.setState({
            searchTxt: value
        })
    }

    public render() {

        return (
            <SafeAreaView
                style={styles.container}>
                <StatusBar backgroundColor={colors.offWhiteBG} />
                <View style={styles.searchBarView}>
                    <TouchableOpacity>
                        <Back />
                    </TouchableOpacity>
                    <SearchBarComponent
                        placeholder={'Search'}
                        containerStyle={styles.searchContainerStyle}
                        value={this.state.searchTxt}
                        onChangeText={this.onSearchChange}
                    />
                </View>
                <SearchTab />
            </SafeAreaView>
        );
    }
}

function SearchTab() {
    return (
        <Tab.Navigator tabBarOptions={{
            style: { backgroundColor: colors.nWhite.offWhiteBG }
        }}>
            <Tab.Screen name="Challenges" component={UserListScreen} />
            <Tab.Screen name="Users" component={UserListScreen} />
        </Tab.Navigator>
    );
}
export default connect(mapStateToProps, mapDispatchToProps)(UserSearchScreen);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.offWhiteBG
    },
    searchContainerStyle: {
        width: viewport.width * 0.85,
        padding: 0
    },
    searchBarView: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 10,
        paddingHorizontal: viewport.width * 0.03
    }
});
