import { colors } from "@styles/theme";
import React from "react";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface IProps {
  children: any;
  containerStyle?:object
}

const ListContainer = (props: IProps) => {
  const { children,containerStyle } = props;
  return (
    <SafeAreaView style={[styles.defaultContainerStyle,containerStyle]}>
        {children}
    </SafeAreaView>
  );
};

export default ListContainer;

const styles = StyleSheet.create({
  defaultContainerStyle: {
      flex: 1,
    backgroundColor: colors.backgroundGray,
  },
  defaultContentContainerStyle: {
    alignItems: "center",
  },
});
