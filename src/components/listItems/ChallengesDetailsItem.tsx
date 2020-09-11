import { ChallengeDeadline } from "@components/challengeDeadline";
import { CommonImage } from "@components/images";
import { PlayCount } from "@components/imagewithcount";
import { Input1 } from "@components/texts";
import { colors } from "@styles/colors";
import { fontSizes } from "@styles/theme";
import { viewport } from "@styles/viewport";
import { getInitials } from "@utils/InitialsUtils";
import React from "react";
import { StyleSheet, View } from "react-native";
import { Avatar } from "react-native-elements";
import { FlatList } from "react-native-gesture-handler";

interface IProps {
  id: number;
  challengeName: string;
  challengeProfileUrl: string;
  participants: number;
  deadlineTime: number;
  viewCount: string;
  imageList: Array<string>;
}
const ChallengesDetailsItem = (props: IProps) => {
  const {
    id,
    challengeName,
    challengeProfileUrl,
    participants,
    deadlineTime,
    imageList,
    viewCount,
  } = props;
  const separator = () => {
    return <View style={styles.itemSepatorStyle} />;
  };
  const keyExtractor = (item, index) => index.toString();

  const renderImgView = ({ item }) => (
    <CommonImage source={{ uri: item }} style={styles.imageStyle} />
  );
  return (
    <View>
      <View style={styles.topView}>
        <Avatar
          rounded
          size={"large"}
          source={{ uri: challengeProfileUrl }}
          title={getInitials(challengeName)}
        />
        <View style={styles.middleView}>
          <Input1 style={styles.challengeNameStyle}>
            {"#" + challengeName}
          </Input1>
          <Input1 style={[styles.challengeNameStyle, styles.textParticipate]}>
            {participants + "Participants"}
          </Input1>
        </View>

        <View style={styles.lastView}>
          <ChallengeDeadline deadlineTime={deadlineTime} />
          <View style={styles.countMainView}>
            <PlayCount count={viewCount} textStyle={styles.playText}/>
          </View>
        </View>
      </View>
      <FlatList
        horizontal
        data={imageList}
        contentContainerStyle={styles.contentContainerStyle}
        showsHorizontalScrollIndicator={false}
        ItemSeparatorComponent={separator}
        keyExtractor={keyExtractor}
        renderItem={renderImgView}
      />
    </View>
  );
};
export default ChallengesDetailsItem;
const styles = StyleSheet.create({
  headerStyle: {
    flexDirection: "row",
    justifyContent: "flex-end",
    paddingHorizontal: viewport.width * 0.05,
    paddingVertical: 10,
  },
  topView: {
    flexDirection: "row",
    paddingLeft: viewport.width * 0.05,
    alignItems: "center",
    marginBottom: 10,
  },
  middleView: { width: viewport.width * 0.55, paddingLeft: 10 },
  lastView: {
    width: viewport.width * 0.25,
    justifyContent: "flex-start",
    alignItems: "flex-start",
  },
  playText:{
      color:colors.black
  },
  challengeNameStyle: {
    fontFamily: "OpenSans",
    fontSize: fontSizes.f5,
    fontWeight: "normal",
    fontStyle: "normal",
    letterSpacing: 0.35,
    color: colors.black,
  },
  itemSepatorStyle: {
    marginHorizontal: 5,
  },
  textParticipate: {
    fontWeight: "300",
    marginTop: 5,
  },
  imageStyle: {
    width: viewport.width * 0.25,
    height: viewport.height * 0.2,
    borderRadius: 10,
  },
  contentContainerStyle: {
    marginHorizontal: viewport.width * 0.05,
  },
  countMainView: { marginTop: 5 },
});
