import React from "react";
import { StyleSheet } from "react-native";
import { Button, ButtonProps } from "react-native-elements";
import Icon from "react-native-vector-icons/Ionicons";

interface IProps extends ButtonProps {}

const FollowButton = (props: IProps) => {
  const { title, onPress, ...rest } = props;
  return (
    <Button
      {...rest}
      title={title}
      type={"solid"}
      onPress={onPress}
      buttonStyle={styles.defaultButtonStyle}
      titleStyle={styles.defaulTtitleStyle}
      icon={<Icon name="add-outline" size={20} color="white" />}
      iconRight
    />
  );
};

export default FollowButton;

export const styles = StyleSheet.create({
  defaultButtonStyle: {
    width: 90,
    height: 30,
    borderRadius: 20
  },
  defaulTtitleStyle: {
    fontFamily: "OpenSans",
    fontSize: 15,
    fontWeight: "normal",
    fontStyle: "normal",
    letterSpacing: 0.53,
    textAlign: "center",
    color: "#f5f5f7"
  }
});
