import { FollowButton } from "@components/buttons";
import { CommonImage } from "@components/images";
import { Input1 } from "@components/texts";
import { colors, viewport } from "@styles/theme";
import React from "react";
import { StyleSheet, View } from "react-native";

interface IProps {
  onFollowClick: () => void;
  profileName: String;
  profileHighlights: String;
  videos: String;
  followers: String;
  following: String;
  videosPoints: String;
  followersPoints: String;
  followingPoints: String;
  imageURI: String;
  videosPointsImg: any;
  followersPointsImg: any;
  followingPointsImg: any;
}

const ProfileHeader = (props: IProps) => {
  const {
    onFollowClick,
    profileName,
    profileHighlights,
    videos,
    followers,
    following,
    videosPoints,
    followersPoints,
    followingPoints,
    videosPointsImg,
    followersPointsImg,
    followingPointsImg,
    imageURI
  } = props;
  const imgURI = { uri: imageURI };
  return (
    <View style={styles.defaultContainerStyle}>
      <View style={styles.profileRow}>
        <View style={styles.profileContainer}>
          <CommonImage containerStyle={styles.profileImg} source={imgURI} />
          <Input1 style={styles.profileNameStyle}>{profileName}</Input1>
        </View>
        <View>
          <FollowButton onPress={onFollowClick} title="Follow" />
        </View>
      </View>
      <View style={styles.profileHeighlight}>
        <Input1>{profileHighlights}</Input1>
      </View>
      <View style={styles.viewsRow}>
        <View style={styles.viewsItm}>
          <Input1>{videos}</Input1>
          <Input1>Videos</Input1>
        </View>
        <View style={styles.viewsItm}>
          <Input1>{followers}</Input1>
          <Input1>Followers</Input1>
        </View>
        <View style={styles.viewsItm}>
          <Input1>{following}</Input1>
          <Input1>Following</Input1>
        </View>
      </View>
      <View style={styles.pointsContainer}>
        <View style={styles.pointStyles}>
          {props.videosPointsImg}
          <Input1 style={styles.margin}>{videosPoints}</Input1>
        </View>
        <View style={styles.pointStyles}>
          {props.followersPointsImg}
          <Input1 style={styles.margin}>{followersPoints}</Input1>
        </View>
        <View style={styles.pointStyles}>
          {props.followingPointsImg}
          <Input1 style={styles.margin}>{followingPoints}</Input1>
        </View>
      </View>
    </View>
  );
};

export default ProfileHeader;

export const styles = StyleSheet.create({
  defaultContainerStyle: {
    width: viewport.width,
    display: "flex",
    padding: 15
  },
  viewsItm: {
    flex: 1,
    alignItems: "center"
  },
  profileNameStyle: {
    marginLeft: 10,
    fontSize: 15
  },
  profileImg: {
    alignItems: "center",
    justifyContent: "center",
    height: 80,
    width: 80,
    borderRadius: 40,
    borderWidth: 1,
    borderColor: colors.blue
  },
  profileContainer: {
    flexDirection: "row",
    alignItems: "center"
  },
  profileRow: {
    flexDirection: "row",
    justifyContent: "space-between"
  },
  profileHeighlight: {
    flexShrink: 1,
    marginTop: 8,
    margin: 5
  },
  viewsRow: {
    flexDirection: "row",
    alignSelf: "center",
    justifyContent: "space-evenly"
  },
  pointsContainer: {
    flexDirection: "row",
    alignSelf: "center",
    marginTop: 5,
    justifyContent: "space-between"
  },
  pointStyles: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center"
  },
  margin: {
    marginLeft: 5
  }
});
