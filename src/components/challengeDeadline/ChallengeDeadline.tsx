import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { viewport, colors, fontSizes } from '@styles/theme';
import { getDateDifference, getTimeDifference, getDateFormat } from '@utils/DateTimeUtil';
import Icon from "react-native-vector-icons/Ionicons";

interface IProps {
    deadlineTime: number
}

export default function ChallengeDeadline(props: IProps): React.ReactElement {
    var now = "09/08/2020 03:30:00";
    var then = "09/08/2020 05:20:30";
    //use this method to convert 24 hr date format
    // getDateFormat()
    const { deadlineTime } = props
    var dateDiffrent = getDateDifference(now, then)
    var displayTime = ''
    var isTimeView = false;
    if (dateDiffrent !== undefined) {
        if (dateDiffrent.days > 1) {
            if (dateDiffrent.months > 0) {
                displayTime = displayTime + dateDiffrent.months + "Months "
            }
            if (dateDiffrent.weeks > 0) {
                displayTime = displayTime + dateDiffrent.weeks + "Weeks "
            }
            if (dateDiffrent.days > 0) {
                displayTime = displayTime + dateDiffrent.days + "Days"
            }
        } else {
            isTimeView = true;
            displayTime = getTimeDifference(then)
        }
    }

    return <View>
        <View style={styles.counterStyle}>
            {/* <CommonImage source={googleLogo} containerStyle={{ width: 22, height: 22 }} /> */}
            {isTimeView ?
                <Icon
                    name={"close-outline"}
                    size={24}
                    color={colors.coral}
                /> :
                <Icon
                    name={"close-outline"}
                    size={24}
                    color={colors.black}
                />}
            <Text style={styles.textStyle}>{displayTime}</Text>
        </View>
    </View>

}

const styles = StyleSheet.create({
   counterStyle: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    textStyle: {
        fontFamily: "OpenSans",
        marginLeft: 8,
        fontSize: fontSizes.f7,
        fontWeight: "300",
        fontStyle: "normal",
        letterSpacing: 0.44,
        color: colors.black
    }
});
