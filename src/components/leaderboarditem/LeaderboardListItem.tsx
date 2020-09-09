import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { viewport, colors, fontSizes } from '@styles/theme';
import { Avatar } from 'react-native-elements';
import { CommonImage } from '@components/images';
import { goldRibbon } from '@assets/images';

interface IProps {
    id: number;
    rank: number,
    profileUrl: string,
    userName: string
    viewsCount: string;
    votesCount: string;
    commentsCount: string;
    onPress?: () => void
}

export default function LeaderboardListItem(props: IProps): React.ReactElement {
    const { id, rank, profileUrl, userName, viewsCount, commentsCount, votesCount, onPress } = props;

    return (
        <TouchableOpacity
            style={styles.container}
            onPress={onPress}>
            {rank === 1 || rank === 2 || rank === 3 ?
                <View style={styles.ribbonViewStyle}><CommonImage
                    source={goldRibbon}
                    containerStyle={styles.ribbonStyle}
                /></View>
                :
                <Text style={styles.rankStyle}>{rank}</Text>}
            <Avatar
                rounded
                size={'medium'}
                source={{ uri: profileUrl }}
                title={userName}
            />
            <Text style={styles.textStyles}>{votesCount}</Text>
            <Text style={styles.textStyles}>{viewsCount}</Text>
            <Text style={styles.textStyles}>{commentsCount}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: viewport.width * 0.05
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
    textStyles: {
        fontFamily: "OpenSans",
        fontSize: fontSizes.f5,
        fontWeight: "300",
        fontStyle: "normal",
        letterSpacing: 0,
        color: "#2e3638",
        width: viewport.width * 0.22,
        textAlign: 'center'
    },
    ribbonStyle: {
        width: 25,
        height: 25
    },
    ribbonViewStyle: {
        width: viewport.width * 0.1,
        height: 10,
        justifyContent: 'center',
        alignItems: 'center'
    }
});
