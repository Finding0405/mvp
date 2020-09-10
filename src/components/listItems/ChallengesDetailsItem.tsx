import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

import { viewport } from "@styles/viewport";
import { colors } from "@styles/colors";
import { ChallengeDeadline } from "@components/challengeDeadline";
import { PlayCount } from "@components/imagewithcount";
import { Avatar } from "react-native-elements";
import { getInitials } from "@utils/InitialsUtils";
import { fontSizes } from "@styles/theme";
import { FlatList } from "react-native-gesture-handler";
import { CommonImage } from "@components/images";

interface IProps {
    id: number;
    challengeName: string;
    challengeProfileUrl: string,
    participants: number;
    deadlineTime: number,
    viewCount: string;
    imageList: Array<string>
}
const ChallengesDetailsItem = (props: IProps) => {
    const { id, challengeName, challengeProfileUrl, participants, deadlineTime, imageList, viewCount } = props;
    const separator = () => {
        return <View style={styles.itemSepatorStyle} />
    }
    const keyExtractor = (item, index) => index.toString();

    return (
        <View>

            <View style={styles.topView}>
                <Avatar
                    rounded
                    size={'large'}
                    source={{ uri: challengeProfileUrl }}
                    title={getInitials(challengeName)}
                />

                <View style={styles.middleView}>
                    <Text style={styles.challengeNameStyle}>#{challengeName}</Text>
                    <Text style={[styles.challengeNameStyle, { fontWeight: "300" ,marginTop:5}]}>{participants} Participants</Text>
                </View>

                <View style={styles.lastView}>
                    <ChallengeDeadline deadlineTime={deadlineTime} />
                  <View style={styles.countMainView}><PlayCount count={viewCount} /></View>
                </View>

            </View>
            <FlatList
                horizontal
                data={imageList}
                contentContainerStyle={styles.contentContainerStyle}
                showsHorizontalScrollIndicator={false}
                ItemSeparatorComponent={separator}
                keyExtractor={keyExtractor}
                renderItem={({ item }) =>
                    <CommonImage
                        source={{ uri: item }}
                        style={styles.imageStyle}
                    />

                } />
        </View>
    );
};
export default ChallengesDetailsItem;
const styles = StyleSheet.create({
    headerStyle: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        paddingHorizontal: viewport.width * 0.05,
        paddingVertical: 10
    },
    topView:{ 
        flexDirection: 'row',
        paddingLeft: viewport.width * 0.05, 
        alignItems: 'center',
        marginBottom:10 
    },
    middleView:{width:viewport.width*0.55,paddingLeft:10},
    lastView:{width:viewport.width*0.25},
    challengeNameStyle: {
        fontFamily: "OpenSans",
        fontSize: fontSizes.f5,
        fontWeight: "normal",
        fontStyle: "normal",
        letterSpacing: 0.35,
        color: colors.black
    },
    itemSepatorStyle: {
        marginHorizontal: 5
    },
    imageStyle:{width: viewport.width * 0.25, height: viewport.height * 0.20, borderRadius: 10 },
    contentContainerStyle:{
        marginHorizontal:viewport.width*0.05
    },
    countMainView:{marginTop:5}
});
