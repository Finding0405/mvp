import React from "react";
import {
  RefreshControl,
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
  Text,
} from "react-native";
import { connect } from "react-redux";

import { colors, fontSizes, viewport } from "@styles/theme";
import { ScreenHeader } from "@components/headers";
import { ScreenContainer } from "@components/containers";
import { SafeAreaView } from "react-native-safe-area-context";
import { PrimaryTextInput, TextAreaInput } from "@components/textInputs";
import { CommonImage } from "@components/images";
import { addIcon, editIcon, coinLogo } from "@assets/images";
import { AddEditIcon } from "@components/addediticon";
import Prize from "@components/prize/Prize";
import { TouchableOpacity } from "react-native-gesture-handler";
import PrimaryButton from "@components/form/PrimaryButton";

interface IProps {}
interface IState {
  title: string;
  description: string;
  isVideoUploaded: boolean;
}

export const mapStateToProps = (state: any) => {
  return {};
};

export const mapDispatchToProps = (dispatch: any) => {
  return {};
};

export class CreateChallengeScreen extends React.Component<IProps, IState> {
  state = {
    title: "",
    description: "",
    isVideoUploaded: true,
  };

  public render() {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar backgroundColor={colors.backgroundGray} />
        <ScreenHeader
          headerCenterTitle=" Create a Challenge"
          rightComponent={<View />}
          containerStyle={styles.header}
        />
        <ScrollView style={styles.scrollViewStyle}>
          <View>
            <PrimaryTextInput
              getFinalValue={(value) => {
                this.setState({
                  title: value,
                });
              }}
              inputLabel={"Title"}
              placeholder={"Name your Challenge"}
              containerStyle={{ backgroundColor: colors.backgroundGray }}
            />
          </View>

          <View>
            <View style={styles.videoMainView}>
              <Text style={styles.instructionalTextStyle}>
                Instructional Video
              </Text>
              {!this.state.isVideoUploaded ? (
                <TouchableOpacity onPress={() => {}}>
                  <CommonImage
                    source={addIcon}
                    containerStyle={styles.addImage}
                  />
                </TouchableOpacity>
              ) : (
                <View style={styles.uploadImageStyle}>
                  <CommonImage
                    source={coinLogo}
                    containerStyle={styles.uploadedImage}
                  />
                  <View style={styles.uploadEditMain}>
                    <CommonImage
                      source={editIcon}
                      containerStyle={styles.uploadEdit}
                    />
                  </View>
                </View>
              )}
            </View>
            <Text
              style={[
                styles.addAVideoThatDem,
                { width: viewport.width * 0.65 },
              ]}
            >
              Add a video that demonstrates the Challenge to other competitors.{" "}
            </Text>
          </View>

          <View style={styles.descriptionMain}>
            <Text style={[styles.instructionalTextStyle, { marginBottom: 8 }]}>
              Description
            </Text>
            <TextAreaInput
              placeholder={
                "Add a description so your competitors know the rules."
              }
              containerStyle={styles.textArea}
              getFinalValue={(value) => {
                this.setState({
                  description: value,
                });
              }}
            />
          </View>

          <View style={styles.tagMainView}>
            <Text style={styles.instructionalTextStyle}>Tag</Text>
            <AddEditIcon
              isAdd={true}
              onAddPress={() => {}}
              onEditPress={() => {}}
            />
          </View>

          <View style={{ marginTop: 20 }}>
            <Text style={styles.instructionalTextStyle}>Prizes</Text>

            <View style={styles.prizeView}>
              <Prize number={"1st"} prize={"200k"} />
              <Prize number={"1st"} prize={"200k"} />
              <Prize number={"1st"} prize={"200k"} />
            </View>
          </View>

          <View style={styles.btnView}>
            <PrimaryButton
              title={"Next"}
              textStyles={{
                color: true ? colors.white : colors.grey9,
              }}
              onPress={() => {}}
              customStyles={styles.btnCustomStyle}
            />
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }
}

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(CreateChallengeScreen);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundGray,
  },
  header: {
    backgroundColor: colors.backgroundGray,
    width: "100%",
    height: 55,
    paddingTop: 0,
  },
  scrollViewStyle: {
    paddingTop: 15,
    paddingHorizontal: viewport.width * 0.05,
  },
  tagMainView: {
    justifyContent: "space-between",
    flexDirection: "row",
    marginTop: 10,
  },
  videoMainView: {
    justifyContent: "space-between",
    flexDirection: "row",
    marginTop: 10,
  },
  textArea: {
    borderWidth: 1,
    borderColor: colors.gray,
    width: viewport.width * 0.9,
    borderRadius: 10,
  },
  prizeView: {
    justifyContent: "space-evenly",
    flexDirection: "row",
    paddingVertical: 10,
  },
  titleStyle: {
    height: 27,
    fontFamily: "OpenSans",
    fontSize: 20,
    fontWeight: "300",
    fontStyle: "normal",
    letterSpacing: 0.44,
    color: colors.almostBlack,
  },
  addImage: { width: 25, height: 25 },
  instructionalTextStyle: {
    height: 27,
    fontFamily: "OpenSans",
    fontSize: 20,
    fontWeight: "300",
    fontStyle: "normal",
    letterSpacing: 0.44,
    color: colors.black,
  },
  addAVideoThatDem: {
    marginTop: 10,
    fontFamily: "OpenSans",
    fontSize: fontSizes.f5,
    fontWeight: "300",
    fontStyle: "normal",
    letterSpacing: 0.35,
    color: colors.black,
  },
  btnCustomStyle: {
    backgroundColor: colors.softBlue,
    borderRadius: 10,
  },
  descriptionMain: { marginTop: 15 },
  uploadImageStyle: { position: "absolute", right: 0, paddingRight: 15 },
  uploadedImage: { width: 60, height: 80, borderRadius: 8 },
  uploadEdit: { width: 30, height: 30 },
  uploadEditMain: { position: "absolute", right: 0 },
  btnView: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 15,
    marginBottom: 20,
  },
});
