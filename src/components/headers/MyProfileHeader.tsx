import { editIcon } from "@assets/images";
import { ChallengeIcon } from "@components/images/ChallengeIcon";
import { viewport } from "@styles/theme";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface IProps {
  onEditClick: () => void;
  profileName: String;
  profileHighlights: String;
  videos: String;
  followers: String;
  following: String;
  videosPoints: String;
  followersPoints: String;
  followingPoints: String;
}

const ProfileHeader = (props: IProps) => {
  const {
    onEditClick,
    profileName,
    profileHighlights,
    videos,
    followers,
    following
  } = props;
  return (
    <View style={styles.defaultContainerStyle}>
      <View style={styles.profilePicContainer}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <ChallengeIcon
            imageLink={""}
            imageTitle={"Demo Test"}
            showInitials={false}
            onImagePicked={() => {}}
          />
          <Text style={{ marginLeft: 10, marginRight: 10, fontSize: 15 }}>
            {profileName}
          </Text>
          <TouchableOpacity onPress={onEditClick}>
            <Image source={editIcon}></Image>
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.highlightContiner}>
        <Text>{profileHighlights}</Text>
      </View>
      <View style={styles.viewsContainer}>
        <View style={styles.viewsItm}>
          <Text>{videos}</Text>
          <Text>Videos</Text>
        </View>
        <View style={styles.viewsItm}>
          <Text>{followers}</Text>
          <Text>Followers</Text>
        </View>
        <View style={styles.viewsItm}>
          <Text>{following}</Text>
          <Text>Following</Text>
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
  profilePicContainer: {
    flexDirection: "row",
    justifyContent: "space-between"
  },
  highlightContiner: {
    flexShrink: 1,
    marginTop: 8,
    margin: 5
  },
  viewsContainer: {
    flexDirection: "row",
    alignSelf: "center",
    justifyContent: "space-evenly"
  },
  viewsItm: {
    flex: 1,
    alignItems: "center"
  }
});
