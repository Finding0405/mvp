import React from "react";
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
  Text,
} from "react-native";
import { connect } from "react-redux";

import { theme } from "@styles/theme";

interface IProps {}
interface IState {}

export const mapStateToProps = (state: any) => {
  return {};
};

export const mapDispatchToProps = (dispatch: any) => {
  return {};
};

export class GetStartedScreen extends React.Component<IProps, IState> {
  public render() {
    return (
      // <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View
          style={{
            flex: 1,
            flexDirection: "column",
            justifyContent: "flex-end",
          }}
        >
          <View
            style={{
              height: "50%",
              width: "100%",
              backgroundColor: "#fff",
              justifyContent: "center",
            }}
          >
            <Text>Testing a modal with transparent background</Text>
          </View>
        </View>
      // </ScrollView>
    );
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(GetStartedScreen);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.backgroundGray,
  },
});
