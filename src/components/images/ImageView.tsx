import React from "react";
import { StyleSheet, TouchableOpacity, Text, View } from "react-native";
import { Image, ImageProps, Avatar, AvatarProps } from "react-native-elements";
import { colors } from "@styles/colors";

interface IProps extends AvatarProps {
  imageLink?: any;
  imageTitle?: string;
  showInitials?: boolean;
  onImagePicked: () => void;
}

export const ImageView = (props: IProps) => {
  const { imageLink, onImagePicked, imageTitle, showInitials } = props;

  return (
    <TouchableOpacity style={{ width: 88 }} onPress={() => onImagePicked()}>
      <Avatar
        rounded
        overlayContainerStyle={{
          backgroundColor: colors.placeholderBackground,
        }}
        // containerStyle={styles.uploadAvatar}
        size="large"
        source={imageLink}
        title={showInitials ? imageTitle : ""}
      />

      <View style={styles.iconView}>
        <Text style={{ alignSelf: "center" }}>e</Text>
      </View>
    </TouchableOpacity>
  );
};

export const styles = StyleSheet.create({
  defaultContainerStyle: {},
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
