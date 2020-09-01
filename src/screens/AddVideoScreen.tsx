import React from 'react';
import { RefreshControl, ScrollView, StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { connect } from 'react-redux';
import {VESDK, VideoEditorModal, Configuration, Tool} from 'react-native-videoeditorsdk';
import auth, { FirebaseAuthTypes } from "@react-native-firebase/auth";
import { colors } from '@styles/theme';
import { RouteNames } from '@navigation/routes';
import ImagePicker from 'react-native-image-picker';


interface IProps {
  navigation: any;
}
interface IState {
}

const configuration: Configuration = {

    /**
   * The menu items (or tools) to display in the main menu.
   * @example // Defaults to:
   * [Tool.TRIM, Tool.TRANSFORM, Tool.FILTER, Tool.ADJUSTMENT, Tool.FOCUS, Tool.STICKER, Tool.TEXT, Tool.TEXT_DESIGN, Tool.OVERLAY, Tool.FRAME, Tool.BRUSH]
   */
  tools: [Tool.TRIM, Tool.FILTER, Tool.STICKER, Tool.TEXT],


  // Configure sticker tool
  // sticker: {
  //   // Enable personal stickers
  //   personalStickers: true,
  //   // Configure stickers
  //   categories: [
  //     // Create sticker category with stickers
  //     {
  //       identifier: 'example_sticker_category_logos',
  //       name: 'Logos',
  //       thumbnailURI: require('./assets/React-Logo.png'),
  //       items: [
  //         {
  //           identifier: 'example_sticker_logos_react',
  //           name: 'React',
  //           stickerURI: require('./assets/React-Logo.png'),
  //         },
  //         {
  //           identifier: 'example_sticker_logos_imgly',
  //           name: 'img.ly',
  //           stickerURI: require('./assets/imgly-Logo.png'),
  //           tintMode: TintMode.SOLID,
  //         },
  //       ],
  //     },
  //     // Reorder and use existing sticker categories
  //     {identifier: 'imgly_sticker_category_animated'},
  //     {identifier: 'imgly_sticker_category_emoticons'},
  //     // Modify existing sticker category
  //     {
  //       identifier: 'imgly_sticker_category_shapes',
  //       items: [
  //         {identifier: 'imgly_sticker_shapes_badge_01'},
  //         {identifier: 'imgly_sticker_shapes_arrow_02'},
  //         {identifier: 'imgly_sticker_shapes_spray_03'},
  //       ],
  //     },
  //   ],
  // },


  // configure filters
  filter: {
    categories: [
      { identifier: "imgly_filter_category_duotone", items: [
        {identifier: "imgly_duotone_desert"},
        {identifier: "imgly_duotone_peach" },
        {identifier: "imgly_duotone_clash" },
        {identifier: "imgly_duotone_plum" },
        {identifier: "imgly_duotone_breezy" },
        {identifier: "imgly_duotone_deepblue" },
        {identifier: "imgly_duotone_frog" },
        {identifier: "imgly_duotone_sunset" },
       ]},
        { identifier: "imgly_filter_category_bw", items: [
        {identifier: "imgly_lut_ad1920" },
        {identifier: "imgly_lut_bw" },
        {identifier: "imgly_lut_x400" },
        {identifier: "imgly_lut_litho" },
        {identifier: "imgly_lut_sepiahigh" },
        {identifier: "imgly_lut_plate" },
        {identifier: "imgly_lut_sin" },
      ]},
    ],
    flattenCategories: true,
  }

};

export const mapStateToProps = (state: any) => {
  return {
  };
};

export const mapDispatchToProps = (dispatch: any) => {
  return {
  };
};

export class AddVideoScreen extends React.Component<IProps, IState> {


  public constructor(props) {
    super(props);
   
  }
 

  public render() {
    return (
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
      >
          <View><Text>Add Video Screen</Text></View>
          <TouchableOpacity style={{margin: 10}}onPress={this.onClickOpenCamera}>
            <Text>Open Camera</Text> 
          </TouchableOpacity>
          <TouchableOpacity style={{margin: 10}} onPress={this.onClickOpenGallery}>
            <Text>Open Gallery</Text> 
          </TouchableOpacity>

      </ScrollView>
    );
  }


  private onClickOpenCamera = () => {


    const options = {
      title: 'Record or pick video',
      videoQuality: 'high',
      durationLimit: 60,
      takePhotoButtonTitle: 'Capture Video',
      // customButtons: [{ name: 'fb', title: 'Choose Photo from Facebook' }],
      storageOptions: {
        // skipBackup: true,
        // path: 'images',
        privateDirectory: true,
      },
      mediaType: 'video',
    };

    // //@ts-ignore
    // ImagePicker.launchImageLibrary(options, (response) => {

    // });


    // //@ts-ignore
    // ImagePicker.launchCamera(options, (response) => {

    // });

    // @ts-ignore
    ImagePicker.showImagePicker(options, (response) => {
      console.log('Response = ', response);
     
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.error) {
        console.log('ImagePicker Error: ', response.error);
      } else if (response.customButton) {
        console.log('User tapped custom button: ', response.customButton);
      } else {
        const source = { uri: response.uri };
        console.log("Source ", source, response);
        // You can also display the image using data:
        // const source = { uri: 'data:image/jpeg;base64,' + response.data };
     
        // const url = response.uri;
        // origURL
        // const video = require('./rizeVideo.mp4');

        // const abc = response.uri;
        // const video = require(abc);

            VESDK.openEditor(response.uri, configuration).then(
                                    (result) => {
                                      console.log(result);
                                    },
                                    (error) => {
                                      console.log(error);
                                    },
                                  );

        this.setState({
          avatarSource: source,
        });
      }
    });

  }

  private onClickOpenGallery = () => {

  }

  public componentDidMount = () => {
    // VESDK.unlockWithLicense(require('./vesdk_android_license'));

    const {  navigation } = this.props;

    // const unsubscribe = 
    navigation.addListener('focus', () => {
      this.onClickOpenCamera();
    });
  }

  public componentWillUnmount() {
    const {  navigation } = this.props;
    navigation.removeListener('focus');
  }

}

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(AddVideoScreen);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundGray,
  },
});
