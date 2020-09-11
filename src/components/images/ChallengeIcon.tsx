import { AddEditIcon } from "@components/addediticon";
import { colors } from "@styles/colors";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { Avatar, AvatarProps } from "react-native-elements";
/**
 * @auther Pooja Soni
 */
interface IProps extends AvatarProps {
  imageLink?: string;
  imageTitle?: string;
  showInitials?: boolean;
  onImagePicked: () => void;
}
//ChallengeIcon
export const ChallengeIcon = (props: IProps) => {
  const { imageLink, onImagePicked, imageTitle, showInitials } = props;

  return (
    <TouchableOpacity
      style={styles.defaultContainerStyle}
      onPress={onImagePicked}
    >
      <Avatar
        rounded
        overlayContainerStyle={{
          backgroundColor: colors.placeholderBackground,
        }}
        size="large"
        source={{ uri: imageLink }}
        title={showInitials ? imageTitle : ""}
      />

      <View style={styles.iconView}>
        <AddEditIcon isAdd={imageLink === "" ? true : false} />
      </View>
    </TouchableOpacity>
  );
};

export const styles = StyleSheet.create({
  defaultContainerStyle: { width: 88 },
  uploadAvatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: colors.placeholderBackground,
  },
  iconView: {
    backgroundColor: colors.rizeBlue,
    width: 24,
    height: 24,
    borderRadius: 12,
    position: "absolute",
    right: 3,
    bottom: 10,
  },
});
