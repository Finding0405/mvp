import React from "react";
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  StatusBar
} from "react-native";
import { connect } from "react-redux";
import {
  VESDK,
  VideoEditorModal,
  Configuration
} from "react-native-videoeditorsdk";
import auth, { FirebaseAuthTypes } from "@react-native-firebase/auth";
import { colors } from "@styles/theme";
import { RouteNames } from "@navigation/routes";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import ViewChallengeScreen from "./ViewChallengeScreen";
import ScreenHeader from "../components/headers/ScreenHeader";
import ProfileHeader from "../components/headers/ProfileHeader";
import MyProfileHeader from "../components/headers/MyProfileHeader";
import Comments from "../assets/img/company.svg";
import ProfileVideo from "./ProfileVideo";

const Tab = createMaterialTopTabNavigator();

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

export class ViewProfileScreen extends React.Component<IProps, IState> {
  public constructor(props) {
    super(props);
  }

  private navigateTo = () => {
    this.props.navigation.navigate(RouteNames.getStarted);
  };

  private signOut = () => {
    auth().signOut();
  };

  public render() {
    return (
      <View style={styles.container}>
        <StatusBar hidden />
        <ScreenHeader />
        <ProfileHeader
          profileName={"User XYZ"}
          profileHighlights={
            "This is great spot for a user bio. Share your story, interest, whatever you want. You have 150 characters"
          }
          videos={"1.3K"}
          followers={"12.5k"}
          following={"10.1K"}
          videosPoints={"x24"}
          followersPoints={"x10"}
          followingPoints={"x40"}
          videosPointsImg={<Comments />}
          followersPointsImg={<Comments />}
          followingPointsImg={<Comments />}
        />
        {/* <MyProfileHeader
          profileName={"User XYZ"}
          profileHighlights={
            "This is great spot for a user bio. Share your story, interest, whatever you want. You have 150 characters"
          }
          videos={"1.3K"}
          followers={"12.5k"}
          following={"10.1K"}
          videosPoints={"x24"}
          followersPoints={"x10"}
          followingPoints={"x40"}
          videosPointsImg={<Comments />}
          followersPointsImg={<Comments />}
          followingPointsImg={<Comments />}
        /> */}
        <MyTabs />
      </View>
    );
  }
}

function MyTabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Videos" component={ProfileVideo} />
      <Tab.Screen name="Chellanges" component={ProfileVideo} />
    </Tab.Navigator>
  );
}
export default connect(mapStateToProps, mapDispatchToProps)(ViewProfileScreen);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundGray
  }
});

/**
 * Previous code
 */

// <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
//   <View>
//     <Text>Add Video Screen</Text>
//   </View>

//   {/* <TouchableOpacity onPress={this.onClick}>
//       <Text>Click here</Text>
//     </TouchableOpacity> */}

//   <TouchableOpacity onPress={this.navigateTo} style={{ margin: 10 }}>
//     <Text>Open Get Started Modal</Text>
//   </TouchableOpacity>

//   <TouchableOpacity onPress={this.signOut} style={{ margin: 10 }}>
//     <Text>Sign out</Text>
//   </TouchableOpacity>
//   <View>
//     <MyTabs />
//   </View>
// </ScrollView>
