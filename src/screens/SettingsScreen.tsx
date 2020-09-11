import { AddEditIcon } from "@components/addediticon";
import { ScreenContainer } from "@components/containers";
import { ScreenHeader } from "@components/headers";
import { AccountInfoRow } from "@components/settings/AccountInfoRow";
import { SettingsRow } from "@components/settings/SettingRow";
import { Input1 } from "@components/texts";
import { RouteNames } from "@navigation/routes";
import { colors, viewport } from "@styles/theme";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { connect } from "react-redux";

interface IProps {
  navigation: any;
}
interface IState {}

export const mapStateToProps = (state: any) => {
  return {};
};

export const mapDispatchToProps = (dispatch: any) => {
  return {};
};

export class SettingsScreen extends React.Component<IProps, IState> {
  onClickAccountInformation = () => {
    this.props.navigation.navigate(RouteNames.accountInfo);
  };
  onClickProfileInformation = () => {
    this.props.navigation.navigate(RouteNames.profileInfo);
  };
  public render() {
    return (
      <ScreenContainer>
        <ScreenHeader
          headerCenterTitle={"Settings"}
          containerStyle={styles.headerStyle}
          centerContainerStyle={styles.headerTextStyle}
          rightComponent={<View />}
        />

        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.containerView}>
            <View style={styles.dividerView} />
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
              <AddEditIcon isAdd={false} />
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
              <AddEditIcon isAdd={false} />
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
              <Input1 style={styles.infoStyle}>Clear Cache</Input1>
              <Input1 style={styles.infoStyle}>0MB</Input1>
            </View>
            <Input1 style={styles.versionStyle}>Rize v1.0.0</Input1>
          </View>
        </ScrollView>
      </ScreenContainer>
    );
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(SettingsScreen);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundGray,
  },
  containerView: { paddingHorizontal: viewport.width * 0.05 },
  headerStyle: {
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
