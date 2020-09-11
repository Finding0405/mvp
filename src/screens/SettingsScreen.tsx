import React from "react";
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
  Text,
} from "react-native";
import { connect } from "react-redux";

import { colors, viewport } from "@styles/theme";
import { SafeAreaView } from "react-native-safe-area-context";
import { ScreenHeader } from "@components/headers";
import { SettingsRow } from "@components/settings/SettingRow";
import { AccountInfoRow } from "@components/settings/AccountInfoRow";
import { AddEditIcon } from "@components/addediticon";
import { RouteNames } from "@navigation/routes";
import { Logger } from "@utils/Logger";
interface IProps {}
interface IState {}

export const mapStateToProps = (state: any) => {
  return {};
};

export const mapDispatchToProps = (dispatch: any) => {
  return {};
};

export class SettingsScreen extends React.Component<IProps, IState> {
  onClickAccountInformation = () => {
    Logger.log("Test");
    this.props.navigation.navigate(RouteNames.accountInfo);
  };
  onClickProfileInformation = () => {};
  public render() {
    return (
      <SafeAreaView style={styles.container}>
        <ScreenHeader
          headerCenterTitle={"Settings"}
          containerStyle={{
            paddingTop: 10,
            backgroundColor: colors.backgroundGray,
          }}
          centerContainerStyle={styles.headerTextStyle}
          rightComponent={<View />}
        />

        <View style={styles.dividerView} />
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={{ paddingHorizontal: viewport.width * 0.05 }}>
            <SettingsRow
              title={"ACCOUNT INFORMATION"}
              onPress={this.onClickAccountInformation}
            />
            <AccountInfoRow title={"Email"} info={""} />
            <AccountInfoRow title={"Phone"} info={""} />
            <AccountInfoRow title={"Birthday"} info={""} />
            <AccountInfoRow title={"Location"} info={""} />
            <View style={styles.rowView}>
              <Text style={styles.infoStyle}>Interest</Text>
              <AddEditIcon isAdd={false} onEditPress={() => {}} />
            </View>
            <View style={styles.dividerView} />
            <SettingsRow
              title={"PROFILE INFORMATION"}
              onPress={this.onClickProfileInformation}
            />
            <AccountInfoRow title={"Username"} info={""} />
            <AccountInfoRow title={"Bio"} info={""} />
            <View style={styles.rowView}>
              <Text style={styles.infoStyle}>Profile Picture</Text>
              <AddEditIcon isAdd={false} onEditPress={() => {}} />
            </View>
            <View style={styles.dividerView} />
            <SettingsRow title={"ABOUT"} />
            <SettingsRow
              title={"Terms of Service"}
              titleStyle={styles.infoStyle}
            />
            <SettingsRow
              title={"Privacy Policy"}
              titleStyle={styles.infoStyle}
            />
            <SettingsRow
              title={"Community Guidelines"}
              titleStyle={styles.infoStyle}
            />
            <View style={styles.dividerView} />
            <SettingsRow title={"SUPPORT"} />
            <SettingsRow
              title={"Report a Problem"}
              titleStyle={styles.infoStyle}
            />
            <SettingsRow title={"Help Center"} titleStyle={styles.infoStyle} />
            <SettingsRow
              title={"Safety Center"}
              titleStyle={styles.infoStyle}
            />
            <SettingsRow
              title={"Edit Password"}
              titleStyle={styles.infoStyle}
            />
            <View style={styles.dividerView} />
            <View style={styles.rowView}>
              <Text style={styles.infoStyle}>Clear Cache</Text>
              <Text style={styles.infoStyle}>0MB</Text>
            </View>
            <Text style={styles.versionStyle}>Rize v1.0.0</Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(SettingsScreen);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundGray,
  },
  headerTextStyle: {
    fontFamily: "OpenSans",
    fontSize: 20,
    fontWeight: "normal",
    fontStyle: "normal",
    letterSpacing: 0.44,
    textAlign: "center",
    color: colors.black,
  },
  dividerView: {
    height: 2,
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: colors.gray,
    marginBottom: 10,
  },
  infoStyle: {
    fontSize: 16,
    fontWeight: "300",
    fontStyle: "normal",
    lineHeight: 22,
    letterSpacing: 0.35,
    color: colors.black,
  },
  versionStyle: {
    fontFamily: "OpenSans",
    fontSize: 12,
    fontWeight: "300",
    fontStyle: "normal",
    letterSpacing: 0,
    textAlign: "center",
    color: colors.black,
    paddingTop: 20,
  },
  rowView: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingBottom: 5,
  },
});
