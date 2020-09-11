import { Clock, ClockInactive } from "@assets/images";
import { Input1 } from "@components/texts";
import {
  DAYS,
  MONTHS,
  SINGLE_SPACE,
  WEEKS,
  LABLE_H,
  LABLE_M,
} from "@constants/config";
import { colors, fontSizes } from "@styles/theme";
import {
  getDateDifference,
  getDateFormat,
  getTimeDifference,
  getTimestampToDate,
} from "@utils/DateTimeUtil";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

import CountDown from "react-native-countdown-component";

interface IProps {
  deadlineTime: number;
  onFinish?: () => void;
  digitStyle?: object;
  digitTxtStyle?: object;
  timeLabelStyle?: object;
  separatorStyle?: object;
}

export default function ChallengeDeadline(props: IProps): React.ReactElement {
  const {
    deadlineTime,
    onFinish,
    digitStyle,
    digitTxtStyle,
    timeLabelStyle,
    separatorStyle,
  } = props;
  var now = getDateFormat(new Date());
  var then = getTimestampToDate(deadlineTime);
  var dateDiffrent = getDateDifference(now, then);
  var displayTime = SINGLE_SPACE;
  var isTimeView = false;
  if (dateDiffrent !== undefined) {
    if (dateDiffrent.days > 1) {
      if (dateDiffrent.months > 0) {
        displayTime = displayTime + dateDiffrent.months + SINGLE_SPACE + MONTHS;
      }
      if (dateDiffrent.weeks > 0) {
        displayTime = displayTime + dateDiffrent.weeks + SINGLE_SPACE + WEEKS;
      }
      if (dateDiffrent.days > 0) {
        displayTime = displayTime + dateDiffrent.days + SINGLE_SPACE + DAYS;
      }
    } else {
      isTimeView = true;
      displayTime = getTimeDifference(now, then);
    }
  }

  return (
    <View>
      <View style={styles.counterStyle}>
        {isTimeView ? (
          <Clock width={16} height={16} />
        ) : (
          <ClockInactive width={16} height={16} />
        )}
        {!isTimeView ? (
          <Text style={styles.textStyle}>{displayTime}</Text>
        ) : (
          <CountDown
            size={8}
            until={parseInt(displayTime)}
            onFinish={() => {
              onFinish;
            }}
            digitStyle={{ ...styles.digitStyle, ...digitStyle }}
            digitTxtStyle={{ ...styles.digitTxtStyle, ...digitTxtStyle }}
            timeLabelStyle={{ ...timeLabelStyle, ...timeLabelStyle }}
            separatorStyle={{ ...styles.separatorStyle, ...separatorStyle }}
            timeToShow={[LABLE_H, LABLE_M]}
            timeLabels={{ m: null, s: null }}
            showSeparator
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  counterStyle: {
    flexDirection: "row",
    alignItems: "center",
  },
  textStyle: {
    fontFamily: "OpenSans",
    marginLeft: 8,
    fontSize: fontSizes.f7,
    fontWeight: "300",
    fontStyle: "normal",
    letterSpacing: 0.44,
    color: colors.black,
  },
  separatorStyle: {
    color: colors.gray,
    padding: 0,
  },
  timeLabelStyle: {
    color: colors.black,
    alignItems: "center",
  },

  digitTxtStyle: {
    color: colors.coral,
    padding: 0,
    fontSize: fontSizes.f4,
  },
  digitStyle: {
    backgroundColor: colors.offWhiteBG,
    fontSize: fontSizes.f4,
  },
});
