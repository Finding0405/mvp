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

import { colors, viewport, fontSizes, spaces } from "@styles/theme";
import { AuthenticationService } from "@services/AuthenticationService";
import { ChallengeRepository } from "@repositories/Challenge";
import { ProfileRepository } from "@repositories/profile";

import { ModalHeader, ScreenHeader } from "@components/headers";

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
import { videoModal } from "@mocks/VideoModal";
import { commentModal, IComment, loadMoreList } from "@mocks/CommentModal";
import { tagModal, ITag } from "@mocks/TagModal";
import { SafeAreaView } from "react-navigation";
import LeaderboardListItem from "@components/leaderboarditem/LeaderboardListItem";
import { ILeaderboardItem, leaderBoardModel } from "@mocks/LeaderBoardModel";
import Switch from "@components/switch/switch";

interface IProps { }
interface IState {
    loading: boolean; // user list loading
    isRefreshing: boolean; //for pull to refresh
    leaderboardItemList: Array<ILeaderboardItem>,
    selectedListType: single
}

export const mapStateToProps = (state: any) => {
    return {};
};

export const mapDispatchToProps = (dispatch: any) => {
    return {};
};

export class LeaderboardScreen extends React.Component<IProps, IState> {

    state = {
        loading: false, // user list loading
        isRefreshing: false, //for pull to refresh
        leaderboardItemList: leaderBoardModel,
        selectedListType: "single"
    };

    onRefresh = () => {
        this.setState({ isRefreshing: true }, () => {
            leaderBoardModel.push({
                id: 11,
                rank: 11,
                profileUrl: "https://www.rd.com/wp-content/uploads/2017/09/01-shutterstock_476340928-Irina-Bg-1024x683.jpg",
                userName: "Akshay Ambaliya",
                viewsCount: "20k",
                votesCount: "30k",
                commentsCount: "50k"
            });
        }); // true isRefreshing flag for enable pull to refresh indicator
        this.setState({ isRefreshing: false, leaderboardItemList: leaderBoardModel });
    };

    handleLoadMore = () => {
        console.log("AddMore")
        var leaderBoardItem: Array<ILeaderboardItem> = this.state.leaderboardItemList;
        leaderBoardModel.map(item => {
            leaderBoardItem.push(item);
        });

        this.setState({
            leaderboardItemList: leaderBoardItem
        });
    };

    separator = () => {
        return <View style={styles.itemSepatorStyle} />
    }

    headerComponent = () => {
        return <View style={styles.headerStyle}>
            <Text style={styles.headerText}>VOTES</Text>
            <Text style={styles.headerText}>VIEWS</Text>
            <Text style={styles.headerText}>COMMENTS</Text>
        </View>
    }

    keyExtractor = (item, index) => index.toString();

    onListTypeChange = (value) => {
        this.setState({
            selectedListType: value
        })
    }
    public render() {

        return (
            <SafeAreaView
                style={styles.container}>
                <StatusBar backgroundColor={colors.offWhiteBG} />
                <ScreenHeader
                    headerCenterTitle="Today's Leaders"
                    rightComponent={<View />}
                    leftComponent={<View />}
                    containerStyle={styles.header}
                />
                <View style={styles.tagSwitch}>
                    <Text style={styles.tagTextStyle}>#Test</Text>
                    <Switch
                        onChange={this.onListTypeChange} />
                </View>
                {
                    this.state.selectedListType === 'single' && this.headerComponent()
                }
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
                    onEndReached={this.handleLoadMore}
                    renderItem={({ item, index }) =>
                        <LeaderboardListItem
                            id={item.id}
                            rank={item.rank}
                            profileUrl={item.profileUrl}
                            userName={item.userName}
                            commentsCount={item.commentsCount}
                            viewsCount={item.viewsCount}
                            votesCount={item.votesCount}
                            onPress={() => {

                            }}
                        />

                    }
                    keyExtractor={this.keyExtractor}
                />

            </SafeAreaView>
        );
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(LeaderboardScreen);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.offWhiteBG
    },
    header: {
        backgroundColor: colors.offWhiteBG
    },
    tagSwitch: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 10,
        alignItems:'center'
    },
    contentContainerStyle: {

    },
    itemSepatorStyle: {
        height: 1,
        backgroundColor: colors.lightGrey,
        marginVertical: 10,
        marginHorizontal: viewport.width * 0.05
    },
    headerText: {
        fontFamily: "OpenSans",
        fontSize: fontSizes.f5,
        fontWeight: "normal",
        fontStyle: "normal",
        color: colors.black,
        width: viewport.width * 0.22,
        textAlign: 'center'
    },
    headerStyle: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        paddingHorizontal: viewport.width * 0.05,
        paddingVertical: 10
    },
    tagTextStyle:{
        fontFamily: "OpenSans",
        fontSize: fontSizes.f7,
        fontWeight: "normal",
        fontStyle: "normal",
        letterSpacing: 0.44,
        color: colors.black
    }
});
