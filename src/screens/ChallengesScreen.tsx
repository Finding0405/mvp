import React from "react";
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
  Text,
  Image,
} from "react-native";
import { connect } from "react-redux";
import ImagePicker from "react-native-image-picker";
import { colors, viewport } from "@styles/theme";
import { ModalHeader } from "@components/headers";
import { TouchableOpacity } from "react-native-gesture-handler";
import { ImageView } from "@components/images/ImageView";
import { Avatar } from "react-native-elements";
import { BottomSheetModal } from "@components/modals";
import { Logger } from "@utils/Logger";
interface IProps {}
interface IState {
  avatarSource: any;
  isBottomSheetVisible: boolean;
}

export const mapStateToProps = (state: any) => {
  return {};
};

export const mapDispatchToProps = (dispatch: any) => {
  return {};
};

export class ChallengesScreen extends React.Component<IProps, IState> {
  state = {
    avatarSource: "",
    isBottomSheetVisible: false,
  };
  selectFile() {
    var options = {
      title: "Select Image",

      storageOptions: {
        skipBackup: true,
        path: "images",
      },
    };

    ImagePicker.showImagePicker(options, (res) => {
      Logger.log("Response = ", res);

      if (res.didCancel) {
        Logger.log("User cancelled image picker");
      } else if (res.error) {
        Logger.log("ImagePicker Error: ", res.error);
      } else {
        let source = res;
        this.setState({
          avatarSource: source,
        });
      }
    });
  }
  public render() {
    return (
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <ModalHeader
          headerCenterTitle={"IsolationHydration"}
          containerStyle={{
            height: viewport.height * 0.01,
            backgroundColor: colors.backgroundGray,
          }}
          rightComponent={<View />}
        />
        <View style={{ paddingHorizontal: 10 }}>
          <Text
            style={{
              fontSize: 20,
              fontWeight: "300",
              fontStyle: "normal",
              letterSpacing: 0.44,
              color: colors.black,
              paddingTop: 30,
              paddingBottom: 20,
            }}
          >
            Challenge Icon
          </Text>

          <ImageView
            imageLink={this.state.avatarSource}
            imageTitle={"PS"}
            showInitials={true}
            onImagePicked={() => this.selectFile()}
          />
        </View>
      </ScrollView>
    );
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(ChallengesScreen);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundGray,
  },
});
