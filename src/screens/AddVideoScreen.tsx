import React from 'react';
import { RefreshControl, ScrollView, StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { connect } from 'react-redux';
import {VESDK, VideoEditorModal, Configuration} from 'react-native-videoeditorsdk';
import auth, { FirebaseAuthTypes } from "@react-native-firebase/auth";
import { colors } from '@styles/theme';
import { RouteNames } from '@navigation/routes';

interface IProps {
  navigation: any;
}
interface IState {
}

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
    // VESDK.unlockWithLicense(require('./vesdk_android_license'));
  }
 

  private onClick = () => {
    let video =  null ; //require('./rizeVideo.mp4');

    // VESDK.openEditor(video).then(
    //   (result) => {
    //     console.log(result);
    //   },
    //   (error) => {
    //     console.log(error);
    //   },
    // );
  }

  private navigateTo = () => {
    this.props.navigation.navigate(RouteNames.getStarted);
  }

  private signOut = () => {
      auth().signOut();
  }

  public render() {
    return (
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
      >
          <View><Text>Add Video Screen</Text></View>
 
          {/* <TouchableOpacity onPress={this.onClick}>
            <Text>Click here</Text> 
          </TouchableOpacity> */}

          <TouchableOpacity onPress={this.navigateTo} style={{margin:10}}>
            <Text>Open Get Started Modal</Text> 
          </TouchableOpacity>

          <TouchableOpacity onPress={this.signOut} style={{margin:10}}>
            <Text>Sign out</Text> 
          </TouchableOpacity>


      </ScrollView>
    );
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
