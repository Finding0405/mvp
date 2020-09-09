import React, { Children } from "react";
import { Button, ButtonProps } from "react-native-elements";
import Icon from "react-native-vector-icons/FontAwesome";
import { StyleSheet, TouchableOpacity, View, Text, Image } from "react-native";
import { colors, viewport } from "@styles/theme";
import { CommonImage } from "@components/images";
import { googleLogo, editIcon } from "@assets/images";
import { SmallText1, SmallText1Black } from "@components/texts";
import { Avatar } from "react-native-elements";
import { ImageView } from "../images/ImageView";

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
      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <ImageView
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
      <View style={{ flexShrink: 1, marginTop: 8, margin: 5 }}>
        <Text>{profileHighlights}</Text>
      </View>
      <View
        style={{
          flexDirection: "row",
          alignSelf: "center",
          justifyContent: "space-evenly"
        }}
      >
        <View style={{ flex: 1, alignItems: "center" }}>
          <Text>{videos}</Text>
          <Text>Videos</Text>
        </View>
        <View style={{ flex: 1, alignItems: "center" }}>
          <Text>{followers}</Text>
          <Text>Followers</Text>
        </View>
        <View style={{ flex: 1, alignItems: "center" }}>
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
  }
});
