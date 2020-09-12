import React from "react";
import { RouteNames } from "@navigation/routes";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import TabBarIcon from "@components/TabBarIcon";

// Screens
import HomeScreen from "@screens/HomeScreen";
import ViewProfileScreen from "@screens/ViewProfileScreen";
import AddVideoScreen from "@screens/AddVideoScreen";
import ChallengesScreen from "@screens/ChallengesScreen";
import AllUserActivitiesScreen from "@screens/AllUserActivitiesScreen";
import DummyTest from "@screens/DummyTest";
import ProfileVideo from "@screens/ProfileVideo";

import Colors from "@constants/Colors";
import { colors } from "@styles/colors";
import { viewport } from "@styles/viewport";
import { CreateChallengeScreen } from "@screens/CreateChallengeScreen";

import { UserChallengeScreen } from "@screens/UserChallengeScreen";

import LeaderboardScreen from "@screens/LeaderboardScreen";
import { ProfileInformationScreen } from "@screens/ProfileInformationScreen";
import { SettingsScreen } from "@screens/SettingsScreen";
import { AccountInformationScreen } from "@screens/AccountInformationScreen";
import { UserSearchScreen } from "@screens/SearchScreen";

import { ChallengeDetails } from "@mocks/ChallengesDetailsModal";
import { ChallengesDetailsScreen } from "@screens/ChallengesDetailsScreen";
import ViewChallengeContainer from "@modules/challenge/ViewChallengeContainer";
import ViewProfileContainer from "@modules/profile/ViewProfileConnainer";
const SCREEN_HEIGHT = viewport.height;

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const HomeStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false
      }}
    >
<<<<<<< HEAD
      {/* <Stack.Screen name={RouteNames.home} component={HomeScreen} /> */}
      <Stack.Screen name={RouteNames.home} component={DummyTest} />
=======
      {/* <Stack.Screen name={RouteNames.home} component={ViewProfileContainer} /> */}
      <Stack.Screen name={RouteNames.home} component={HomeScreen} />
      {/* <Stack.Screen name={RouteNames.home} component={DummyTest} /> */}
>>>>>>> 5e9ab8698b476d7786913cee07be77baaa39687e
      {/* <Stack.Screen name={RouteNames.home} component={UserChallengeScreen} /> */}
      {/* <Stack.Screen name={RouteNames.home} component={HomeScreen} /> */}

      {/* <Stack.Screen name={RouteNames.settings} component={SettingsScreen} /> */}
      {/* <Stack.Screen
        name={RouteNames.accountInfo}
        component={AccountInformationScreen}
      /> */}
      {/* <Stack.Screen name={RouteNames.home} component={ChallengesDetailsScreen} /> */}

      {/* <Stack.Screen
        name={RouteNames.profileInfo}
        component={ProfileInformationScreen}
      />  */}
      {/* <Stack.Screen name={RouteNames.home} component={SettingsScreen} /> */}
      {/* <Stack.Screen name={RouteNames.home} component={SettingsScreen} /> */}

      {/* <Stack.Screen name={RouteNames.home} component={ChallengesDetailsScreen} /> */}

      {/* <Stack.Screen name={RouteNames.home} component={CreateChallengeScreen} /> */}
      {/* <Stack.Screen name={RouteNames.home} component={ChallengeDummyScreen} /> */}
      {/* <Stack.Screen name={RouteNames.home} component={LeaderboardScreen} /> */}

      {/* <Stack.Screen name={RouteNames.home} component={ChallengesDetailsScreen} /> */}
      {/* <Stack.Screen name={RouteNames.home} component={UserSearchScreen} /> */}
      {/* <Stack.Screen name={RouteNames.home} component={ViewChallengeContainer} /> */}
    </Stack.Navigator>
  );
};

const ChallengesStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false
      }}
    >
      <Stack.Screen
        name={RouteNames.challenges}
        component={ChallengesDetailsScreen}
      />
      {/* <Stack.Screen
        name={RouteNames.challenges}
        component={ViewChallengeScreen}
      /> */}
    </Stack.Navigator>
  );
};

const AddVideoStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name={RouteNames.addVideo} component={AddVideoScreen} />
    </Stack.Navigator>
  );
};

const UserActivitiesStack = () => {
  return (
    <Stack.Navigator>
      {/* <Stack.Screen
        name={RouteNames.viewAllUserActivities}
        component={AllUserActivitiesScreen}
      /> */}
      <Stack.Screen
        name={RouteNames.viewAllUserActivities}
        component={UserChallengeScreen}
      />
    </Stack.Navigator>
  );
};

const ProfileStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false
      }}
    >
      <Stack.Screen
        name={RouteNames.viewProfile}
        component={ViewProfileScreen}
      />
    </Stack.Navigator>
  );
};

const bottomTabNavigatorConfig = {
  screenOptions: ({ route }) => getScreenOptions(route),
  tabBarOptions: {
    activeTintColor: Colors.tabIconSelected,
    inactiveTintColor: Colors.tabIconDefault,
    safeAreaInset: { bottom: "always", top: "never" },
    style: {
      paddingTop: SCREEN_HEIGHT * 0.01,
      backgroundColor: colors.white,
      height: SCREEN_HEIGHT * 0.1,
      borderTopWidth: 1
    },
    labelStyle: {
      paddingBottom: SCREEN_HEIGHT * 0.015,
      fontSize: 12,
      fontFamily: "OpenSans-Semibold"
    }
  }
};

const getScreenOptions = (route: any) => {
  const options: any = {
    headerShown: false
  };

  switch (route.name) {
    case RouteNames.homeTab:
      options.tabBarLabel = "Home";
      // options.title = 'home1';
      options.tabBarIcon = ({ focused }) => (
        <TabBarIcon name="home-outline" focused={focused} />
      );
      break;
    case RouteNames.challengesTab:
      options.tabBarLabel = "Challenges";
      options.tabBarIcon = ({ focused }) => (
        <TabBarIcon name="podium-outline" focused={focused} />
      );
      break;
    case RouteNames.addVideoTab:
      options.tabBarLabel = "Add Video";
      options.tabBarIcon = ({ focused }) => (
        <TabBarIcon name="add-circle-outline" focused={focused} />
      );
      break;
    case RouteNames.allUserActivityTab:
      options.tabBarLabel = "Activities";
      options.tabBarIcon = ({ focused }) => (
        <TabBarIcon name="flash-outline" focused={focused} />
      );
      break;
    case RouteNames.profileTab:
      options.tabBarLabel = "Profile";
      options.tabBarIcon = ({ focused }) => (
        <TabBarIcon name="person-outline" focused={focused} />
      );
      break;

    default:
      break;
  }

  console.log("Screen options ", options);

  return options;
};

export default () => {
  return (
    <Tab.Navigator {...bottomTabNavigatorConfig}>
      <Tab.Screen
        name={RouteNames.homeTab}
        component={HomeStack}
        options={{}}
      />
      <Tab.Screen
        name={RouteNames.challengesTab}
        component={ChallengesStack}
        options={{}}
      />
      <Tab.Screen
        name={RouteNames.addVideoTab}
        component={AddVideoStack}
        options={{}}
      />
      <Tab.Screen
        name={RouteNames.allUserActivityTab}
        component={UserActivitiesStack}
        options={{}}
      />
      <Tab.Screen
        name={RouteNames.profileTab}
        component={ProfileStack}
        options={{}}
      />
    </Tab.Navigator>
  );
};
