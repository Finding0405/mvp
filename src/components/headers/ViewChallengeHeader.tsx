import { Participants } from "@assets/images";
import { ChallengeDeadline } from "@components/challengeDeadline";
import { CommonImage } from "@components/images";
import { Input1 } from "@components/texts";
import { colors, viewport } from "@styles/theme";
import React from "react";
import { StyleSheet, View } from "react-native";

interface IProps {
  chellangeHighlights?: String;
  chellangeEndTime?: number;
  imageURI?: String;
  userViews?: String;
  userLikes?: String;
}

const VideoChallengeHeader = (props: IProps) => {
  const {
    chellangeHighlights,
    chellangeEndTime,
    imageURI,
    userViews,
    userLikes
  } = props;
  const imgURI = { uri: imageURI };
  return (
    <View style={styles.defaultContainerStyle}>
      <View style={styles.header}>
        <View style={styles.directionRow}>
          <View style={styles.profileContainer}>
            <CommonImage containerStyle={styles.profileImg} source={imgURI} />
          </View>
          <View style={styles.challengeRoot}>
            <View style={styles.challengeRow1}>
              <View style={styles.row1Container}>
                <View style={styles.directionRow}>
                  <Participants />
                  <Input1 style={{ marginLeft: 10 }}>{userLikes}</Input1>
                </View>

                <View style={styles.directionRow}>
                  <ChallengeDeadline deadlineTime={chellangeEndTime} />
                </View>
              </View>
              <View style={styles.userViewsContainer}>
                <View style={styles.directionRow}>
                  <Participants />
                  <Input1 style={{ marginLeft: 10 }}>{userViews}</Input1>
                </View>
              </View>
            </View>
            <View style={styles.challengeRow2}></View>
          </View>
        </View>
        <View style={styles.challangeHighlight}>
          <Input1 style={styles.textStyle}>{chellangeHighlights}</Input1>
        </View>
      </View>
    </View>
  );
};

export default VideoChallengeHeader;

export const styles = StyleSheet.create({
  defaultContainerStyle: {
    width: viewport.width,
    display: "flex",
    padding: 15
  },
  header: {
    height: viewport.height * 0.21,
    width: viewport.width,
    marginLeft: 10,
    marginRight: 10
  },
  directionRow: { flexDirection: "row" },
  profileContainer: { flex: 0.25, marginBottom: 5 },
  challengeRoot: { flex: 0.75, marginBottom: 5, marginRight: 15 },
  challengeRow1: { width: "80%", marginTop: 10 },
  challengeRow2: { flexDirection: "row" },
  row1Container: { flexDirection: "row", justifyContent: "space-between" },
  challangeHighlight: { flex: 1, marginRight: 10 },
  textStyle: { flexShrink: 1 },
  userViewsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10
  },
  profileImg: {
    alignItems: "center",
    justifyContent: "center",
    height: 80,
    width: 80,
    borderRadius: 40,
    borderWidth: 1,
    borderColor: colors.blue
  }
});
