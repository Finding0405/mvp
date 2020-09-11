import React, { Component } from "react";
import { Input, InputProps } from "react-native-elements";
import { View, Text, StyleSheet } from "react-native";
import { viewport, colors, fontSizes } from "@styles/theme";
import { CountryCode } from "react-native-country-picker-modal/lib/types";
import { CountryPickerModal } from "@components/modals";

interface IProps extends InputProps {
  style?: Object;
  errorStyle?: Object;
  getFinalMobileNumber: (number: string) => void;
  mobileNumber?: string;
}

interface IState {
  mobileNumber: string;
  callingCode: string;
  countryCode: CountryCode;
  isCountryPickerModalVisible: boolean;
}

class MobileNumberInput extends Component<IProps, IState> {
  public state = {
    mobileNumber: !!this.props.mobileNumber ? this.props.mobileNumber : "",
    callingCode: "+91",
    countryCode: "IN" as CountryCode,
    isCountryPickerModalVisible: false,
  };

  public render() {
    const { mobileNumber } = this.state;

    const { style, ...rest } = this.props;

    return (
      <Input
        placeholder="Enter Phone Number"
        keyboardType={"phone-pad"}
        returnKeyLabel={"Done"}
        value={mobileNumber}
        onChangeText={this.onChangeText}
        onEndEditing={this.onEndEditing}
        onSubmitEditing={this.onEndEditing}
        leftIcon={this.renderLeftIcon()}
        {...rest}
        containerStyle={[styles.defaultStyle, style]}
        inputStyle={[styles.defaultInputStyle]}
      />
    );
  }

  private renderLeftIcon = () => {
    const {
      countryCode,
      isCountryPickerModalVisible,
      callingCode,
    } = this.state;

    return (
      <View>
        <CountryPickerModal
          countryCode={countryCode}
          onSelect={this.onCountrySelected}
          onCloseModal={this.closeCountryPickerModalClosed}
          visible={isCountryPickerModalVisible}
        />
        <Text onPress={this.openCountryPickerModal}>{callingCode}</Text>
      </View>
    );
  };

  private onChangeText = (value: string) => {
    this.setState({
      mobileNumber: value,
    });
  };

  private onEndEditing = () => {
    const { getFinalMobileNumber } = this.props;
    const { callingCode, mobileNumber } = this.state;

    !!getFinalMobileNumber &&
      getFinalMobileNumber(`${callingCode}${mobileNumber}`);
  };

  private onCountrySelected = (data: any) => {
    this.setState({
      callingCode: `+${data.callingCode[0]}`,
      countryCode: data.cca2,
    });
  };

  private openCountryPickerModal = () => {
    this.setState({
      isCountryPickerModalVisible: true,
    });
  };

  private closeCountryPickerModalClosed = () => {
    this.setState({
      isCountryPickerModalVisible: false,
    });
  };

  public getMobileNunmberWithCountryCode = () => {
    const { callingCode, mobileNumber } = this.state;
    return `${callingCode}${mobileNumber}`;
  };
}

export default MobileNumberInput;

const styles = StyleSheet.create({
  defaultStyle: {
    width: viewport.width * 0.922,
    height: 50,
  },
  defaultInputStyle: {
    height: 22,

    fontFamily: "OpenSans",
    fontSize: fontSizes.f5,
    fontWeight: "300",
    fontStyle: "normal",
    letterSpacing: 0.35,
    color: colors.nblack.almostBlack,
  },
});
