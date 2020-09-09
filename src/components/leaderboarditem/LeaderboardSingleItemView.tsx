import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { viewport, colors, fontSizes } from '@styles/theme';
import { Avatar } from 'react-native-elements';
import { CommonImage } from '@components/images';
import { PlayCount, VoteCount, CommentCount } from '@components/imagewithcount';
import { ProfileWithText } from '@components/profilewithtext';
import { goldRibbon } from '@assets/images';

interface IProps {
    id: number;
    rank: number,
    profileUrl: string,
    userName: string
    viewsCount: string;
    votesCount: string;
    commentsCount: string;
    backgroundImageUrl:string,
    onProfileClick?: () => void;
    onCommentCountClick?: () => void;
    onViewCountClick?: () => void;
    onVoteCountClick?: () => void;
}

export default function LeaderboardSingleItemView(props: IProps): React.ReactElement {
    const {
        id,
        rank,
        profileUrl,
        userName,
        viewsCount,
        commentsCount,
        votesCount,
        backgroundImageUrl,
        onProfileClick,
        onCommentCountClick,
        onViewCountClick,
        onVoteCountClick, } = props;

    return (
        <View
            style={styles.container}>
            <CommonImage
                source={{ uri:backgroundImageUrl}}
                containerStyle={styles.imageStyle}
                resizeMode={'cover'}
            />
            <View style={styles.rankView}>
                {rank === 1 || rank === 2 || rank === 3 ?
                    <CommonImage
                        source={goldRibbon}
                        containerStyle={styles.ribbonStyle}
                    />
                    :
                    <Text style={styles.rankStyle}>{rank}</Text>}
            </View>

            <View style={styles.bottomView}>
                <View style={styles.profileView}>
                    <ProfileWithText
                        name={userName}
                        profileUrl={profileUrl}
                        onPress={onProfileClick}
                    /></View>
                <View style={styles.countmainView}>
                    <PlayCount count={viewsCount} onPress={onViewCountClick} />
                    <VoteCount count={votesCount} onPress={onVoteCountClick} />
                    <CommentCount count={commentsCount} onPress={onCommentCountClick} />
                </View>
            </View>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginHorizontal: viewport.width * 0.05,

    },
    imageStyle: {
        width: viewport.width * 0.9,
        height: viewport.height * 0.7,
        borderRadius: 10
    },
    rankView: {
        position: 'absolute',
        top: 20,
        left: 20
    },
    rankStyle: {
        fontFamily: "OpenSans",
        fontSize: fontSizes.f5,
        fontWeight: "300",
        fontStyle: "normal",
        letterSpacing: 0,
        color: "#2e3638",
        width: viewport.width * 0.10,
        textAlign: 'center'
    },
    bottomView: {
        position: 'absolute',
        bottom: 10,

    },
    countmainView: {
        width: viewport.width * 0.9,
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    profileView: {
        marginBottom: 15,
        alignItems: 'flex-start'
    },
    ribbonStyle:{
        width:50,
        height:50
    }

});
