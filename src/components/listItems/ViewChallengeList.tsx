import { graph } from "@assets/images";
import { ChallengeDeadline } from "@components/challengeDeadline";
import { CommonImage } from "@components/images";
import { CommentCount, PlayCount, VoteCount } from "@components/imagewithcount";
import RankCount from "@components/imagewithcount/RankCount";
import { Input1 } from "@components/texts";
import { IChallenge } from "@mocks/ChallengesMock";
import { colors } from "@styles/colors";
import { viewport } from "@styles/viewport";
import React from "react";
import { StyleSheet, View } from "react-native";

/**
 * This component is used to display tag view.
 *
 * @auther Pooja Soni
 */

interface IProps {
  item: IChallenge;
}
const ViewChallengeList = (props: IProps) => {
  const { item } = props;
  return (
    <View style={styles.container}>
      <Input1 style={styles.tagStyle}>{item.hashTag}</Input1>
      <View style={styles.mainView}>
        <View style={styles.imageView}>
          <CommonImage
            style={styles.imageStyle}
            source={{
              uri: item.imageUri,
            }}
          />
        </View>
        <View style={styles.columnView}>
          <View style={styles.challengeRow}>
            <Input1 style={styles.titleView}>{item.challengeName}</Input1>
            <CommonImage source={graph} style={styles.imageGraph} />
          </View>
          <View style={styles.subView}>
            <RankCount
              totalCount={item.totalChallenge}
              pendingCount={item.completedChallenge}
              textStyle={styles.msgView}
              count={item.votes.toString()}
            />
          </View>
          <View style={styles.subView}>
            <View style={styles.itemView}>
              <VoteCount
                textStyle={styles.msgView}
                count={item.votes.toString()}
              />
            </View>
            <View style={styles.itemView}>
              <PlayCount
                textStyle={styles.msgView}
                count={item.playCount.toString()}
              />
            </View>
          </View>
          <View style={styles.subView}>
            <View style={styles.itemView}>
              <CommentCount
                count={item.comments.toString()}
                textStyle={styles.msgView}
              />
            </View>
            <View style={styles.itemView}>
              <ChallengeDeadline deadlineTime={1599912610000} />
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};
export default ViewChallengeList;
const styles = StyleSheet.create({
  container: { width: viewport.width },
  mainView: {
    flexDirection: "row",
    width: viewport.width * 0.9,
    marginHorizontal: viewport.width * 0.05,
  },
  subView: {
    flexDirection: "row",

    width: viewport.width * 0.6,
  },
  imageGraph: { width: 20, height: 20 },
  itemView: { flex: 1, alignItems: "flex-start" },
  tagContainer: { flexDirection: "row", justifyContent: "space-around" },
  titleView: {
    fontFamily: "OpenSans",
    fontSize: 16,
    fontWeight: "normal",
    fontStyle: "normal",
    letterSpacing: 0.35,
    color: colors.black,
  },
  tagStyle: {
    fontFamily: "OpenSans",
    fontSize: 20,
    fontWeight: "normal",
    fontStyle: "normal",
    letterSpacing: 0.44,
    color: colors.black,
    paddingBottom: viewport.width * 0.05,
    paddingHorizontal: viewport.width * 0.05,
  },
  msgView: {
    fontFamily: "OpenSans",
    fontSize: 12,
    fontWeight: "300",
    fontStyle: "normal",
    letterSpacing: 0.27,
    color: colors.countColor,
  },
  imageView: { width: viewport.width * 0.2 },
  imageStyle: { borderRadius: 10, width: 79, height: 125 },
  columnView: {
    width: viewport.width * 0.7,
    justifyContent: "space-around",
    paddingStart: viewport.width * 0.05,
  },
  challengeRow: { flexDirection: "row", justifyContent: "space-between" },
});
