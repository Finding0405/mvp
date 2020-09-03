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
import { ScreenHeader } from "@components/headers";
import { Header } from "react-native-elements";
import { SafeAreaContext, SafeAreaView } from "react-native-safe-area-context";
import { ScreenContainer } from "@components/containers";
import { PrimaryTextInput } from "@components/textInputs";
import { VideoImage } from "@components/images";
import { PrimaryButton } from "@components/buttons";
import OutlineButton from "@components/buttons/OutlineButton";

interface IProps {}
interface IState {}

export const mapStateToProps = (state: any) => {
  return {};
};

export const mapDispatchToProps = (dispatch: any) => {
  return {};
};

export class UploadVideoScreen extends React.Component<IProps, IState> {
  public render() {
    return (
    <Text>{'upload sctre'}</Text>
    );
    return (
      <ScreenContainer>
        <ScreenHeader headerCenterTitle={"Video Upload"} />
        {/* <Text>sfdskjnfsk</Text> */}
        {this.renderVideoIconWithDescription()}
        <PrimaryButton  title={'Post'}
                        
                        />
        <OutlineButton  title={'Create Challenge'}
                        />
        
      </ScreenContainer>
    );
  }




  private renderVideoIconWithDescription = () => {


    return (
      <View
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "flex-end",
          width: 0.92 * viewport.width,
          flex: 1,
          flexWrap: "nowrap",
        }}
      >
        <PrimaryTextInput
          placeholder={"Add a caption for your video."}
          getFinalValue={(value) => {
            console.log("Text input value", value);
          }}
          multiline={true}
          numberOfLines={5}
          style={{
            flex: 0.77,
            paddingLeft: 0,
            paddingBottom: 0,
            marginBottom: -25,
          }}
        />

        <VideoImage
          source={{
            uri:
              "https://mk0avinashchand4q31v.kinstacdn.com/wp-content/uploads/2017/09/ONLINE-BUSINESS-IDEAS-WITH-LOW-INVESTMENT.jpg",
          }}
          containerStyle={{
            flex: 0.33,
          }}
        />
      </View>
    );
  };
}

export default connect(mapStateToProps, mapDispatchToProps)(UploadVideoScreen);

const styles = StyleSheet.create({
  container: {
    display: "flex",
    flex: 1,
    alignItems: "center",
    backgroundColor: colors.backgroundGray,
  },
});
