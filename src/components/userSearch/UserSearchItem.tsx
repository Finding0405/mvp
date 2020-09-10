import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { viewport, colors, fontSizes } from '@styles/theme';
import { Avatar } from 'react-native-elements';

interface IProps {
    id: number,
    profileUrl: string,
    userName: string,
    voteCount: string,
    challengesCount: string,
    containerStyles?: object,
    onPress: () => void
}

export default function UserSearchItem(props: IProps): React.ReactElement {
    const { id, profileUrl, userName, voteCount, challengesCount, onPress, containerStyles } = props;

    return (
        <TouchableOpacity
            style={containerStyles ? { ...styles.container, ...containerStyles } : styles.container}
            onPress={onPress}
        >
            <Avatar
                rounded
                size={'large'}
                source={{
                    uri: profileUrl
                }}
                title={userName}
            />
            <View style={styles.userInfo}>
                <Text style={styles.userNameText}>{userName}</Text>
                <Text style={[styles.userNameText, { fontWeight: "300" }]}>{challengesCount} Challenges • {voteCount} Votes</Text>
            </View>

        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        width: viewport.width * 0.9,
        backgroundColor: colors.offWhiteBG,
        flexDirection: 'row',
        marginLeft:viewport.width * 0.05,
        alignItems:'center'
    },
    userNameText: {
        fontFamily: "OpenSans",
        fontSize: fontSizes.f5,
        fontWeight: "normal",
        fontStyle: "normal",
        letterSpacing: 0.35,
        color: colors.black
    },
    userInfo:{
        paddingLeft:20
    }
});
