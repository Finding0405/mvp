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
    SectionList,
    StatusBar
} from "react-native";
import { FlatGrid } from "react-native-super-grid";
import { connect } from "react-redux";

import { colors, viewport, fontSizes, spaces } from "@styles/theme";
import { SafeAreaView } from "react-navigation";
import { IChallengeDetails, ChallengeDetails } from "@mocks/ChallengesDetailsModal";
import ChallengesDetailsItem from "@components/listItems/ChallengesDetailsItem";
import SearchBarComponent from "@components/searchBar/SearchBar";
import { CommonImage } from "@components/images";
import { googleLogo } from "@assets/images";

interface IProps { }
interface IState {
    loading: boolean; // user list loading
    isRefreshing: boolean; //for pull to refresh
    challengesDetailsList: Array<IChallengeDetails>,
    searchTxt: string

}

export const mapStateToProps = (state: any) => {
    return {};
};

export const mapDispatchToProps = (dispatch: any) => {
    return {};
};

export class ChallengesDetailsScreen extends React.Component<IProps, IState> {

    state = {
        loading: false, // user list loading
        isRefreshing: false, //for pull to refresh
        challengesDetailsList: ChallengeDetails,
        searchTxt: ''
    };

    onRefresh = () => {
        this.setState({ isRefreshing: true }, () => {
            ChallengeDetails.push({
                id: 11,
                challengeName: "#Ropes Challenge",
                challengeProfileUrl: 'https://cdn.fastly.picmonkey.com/contentful/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=800&h=661&q=70&fm=webp',
                participants: 99,

                deadlineTime: 1599822541000,
                viewCount: 678,
                data: [
                    "https://cdn.fastly.picmonkey.com/contentful/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=800&h=661&q=70&fm=webp",
                    "https://cdn.fastly.picmonkey.com/contentful/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=800&h=661&q=70&fm=webp",
                    "https://cdn.fastly.picmonkey.com/contentful/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=800&h=661&q=70&fm=webp",
                    "https://cdn.fastly.picmonkey.com/contentful/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=800&h=661&q=70&fm=webp",
                    "https://cdn.fastly.picmonkey.com/contentful/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=800&h=661&q=70&fm=webp",
                    "https://cdn.fastly.picmonkey.com/contentful/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=800&h=661&q=70&fm=webp"
                ]
            });
        }); // true isRefreshing flag for enable pull to refresh indicator
        this.setState({ isRefreshing: false, challengesDetailsList: ChallengeDetails });
    };

    handleLoadMore = () => {
        console.log("AddMore")
        var challengesDetailsList: Array<IChallengeDetails> = this.state.challengesDetailsList;
        ChallengeDetails.map(item => {
            challengesDetailsList.push(item);
        });

        this.setState({
            challengesDetailsList: challengesDetailsList
        });
    };

    separator = () => {
        return <View style={styles.itemSepatorStyle} />
    }


    keyExtractor = (item, index) => index.toString();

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

                    <SearchBarComponent
                        placeholder={'Search'}
                        containerStyle={styles.searchContainerStyle}
                        value={this.state.searchTxt}
                        onChangeText={this.onSearchChange}
                    />

                    <CommonImage 
                    source={googleLogo}
                    style={{width:20,height:20,marginLeft:10}}
                    />
                </View>

                <FlatList
                    data={this.state.challengesDetailsList}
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
                    renderItem={({ item, index }) =>
                        <ChallengesDetailsItem
                            challengeName={item.challengeName}
                            challengeProfileUrl={item.challengeProfileUrl}
                            deadlineTime={item.deadlineTime}
                            id={index}
                            imageList={item.data}
                            participants={item.participants}
                            viewCount={item.viewCount.toString()} />
                    }
                    keyExtractor={this.keyExtractor}
                />

            </SafeAreaView>
        );
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(ChallengesDetailsScreen);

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
        padding: viewport.width * 0.05,
        alignItems: 'center'
    },
    contentContainerStyle: {

    },
    itemSepatorStyle: {
        marginVertical: 10,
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
    challengeNameStyle: {
        fontFamily: "OpenSans",
        fontSize: fontSizes.f5,
        fontWeight: "normal",
        fontStyle: "normal",
        letterSpacing: 0.35,
        color: colors.black
    },
    searchBarView: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        marginLeft: viewport.width * 0.05
    },
    searchContainerStyle: {
        width: viewport.width * 0.85,
        padding: 0
    },
});
