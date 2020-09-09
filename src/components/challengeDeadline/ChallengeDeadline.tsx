import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { viewport, colors, fontSizes } from '@styles/theme';
import { getDateDifference, getTimeDifference, getDateFormat, getTimestampToDate } from '@utils/DateTimeUtil';
import Icon from "react-native-vector-icons/Ionicons";
import CountDown from 'react-native-countdown-component';

interface IProps {
    deadlineTime: number,
    onFinish: () => void,
    digitStyle?: object,
    digitTxtStyle?: object,
    timeLabelStyle?: object,
    separatorStyle?: object
}

export default function ChallengeDeadline(props: IProps): React.ReactElement {
    const { deadlineTime, onFinish, digitStyle, digitTxtStyle, timeLabelStyle, separatorStyle } = props
    var now = getDateFormat(new Date)
    var then = getTimestampToDate(deadlineTime);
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
            displayTime = getTimeDifference(now, then)
        }
    }

    return <View>
        <View style={styles.counterStyle}>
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
            {!isTimeView ? <Text style={styles.textStyle}>{displayTime}</Text> :
                <CountDown
                    size={15}
                    until={parseInt(displayTime)}
                    onFinish={() => { onFinish }}
                    digitStyle={{ ...styles.digitStyle, ...digitStyle }}
                    digitTxtStyle={{ ...styles.digitTxtStyle, ...digitTxtStyle }}
                    timeLabelStyle={{ ...timeLabelStyle, ...timeLabelStyle }}
                    separatorStyle={{ ...styles.separatorStyle, ...separatorStyle }}
                    timeToShow={['H', 'M']}
                    timeLabels={{ m: null, s: null }}
                    showSeparator
                />}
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
    },
    separatorStyle: {
        color: colors.gray, padding: 0
    },
    timeLabelStyle: {
        color: colors.black
    },
    digitTxtStyle: {
        color: colors.coral, padding: 0
    },
    digitStyle: {
        backgroundColor: colors.offWhiteBG
    }
});
