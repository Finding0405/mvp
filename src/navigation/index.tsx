

import React from 'react';
//import { createAppContainer, createSwitchNavigator } from 'react-navigation';
import { NavigationContainer } from '@react-navigation/native';
import MainTabNavigator from './MainTabNavigator';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen  from '@screens/HomeScreen';
import { RouteNames } from './routes';

// Screens
import ViewProfileScreen  from '@screens/ViewProfileScreen';
import SplashScreen from '@screens/SplashScreen';
import ViewVideoScreen from '@screens/ViewVideoScreen';
import ChallengesScreen from '@screens/ChallengesScreen';
import ViewChallengeScreen from '@screens/ViewChallengeScreen';
import CreateProfileScreen from '@screens/CreateProfileScreen';
import AddVideoScreen from '@screens/AddVideoScreen';
import CreateChallengeScreen from '@screens/CreateChallengeScreen';
import AllUserActivitiesScreen from '@screens/AllUserActivitiesScreen';
import UserSettingsScreen from '@screens/UserSettingsScreen';
import GetStartedScreen from '@screens/GetStartedScreen';

const Stack = createStackNavigator();
// https://reactnavigation.org/docs/auth-flow

export default AppContainer = () => {
  return (
    <NavigationContainer>
      {
        appScreens()
      }
    </NavigationContainer>
  );
}


const appScreens = () => {
  const isSignedIn = false ;
  return (
    // <Stack.Navigator initialRouteName={RouteNames.app} >
    <Stack.Navigator initialRouteName={RouteNames.getStarted} >
      {commonScreens()}
      {
        isSignedIn ? 
        UserScreens() :
        authScreens()
      }     
    </Stack.Navigator>
  );
}



const commonScreens = () => {
  return (
    <>
    {/* Start Screens */}
      <Stack.Screen name={RouteNames.splash} component={SplashScreen} />

    {/* Home Screens */}
      <Stack.Screen name={RouteNames.app} component={MainTabNavigator} options={{headerShown: false}} />
      <Stack.Screen name={RouteNames.home} component={HomeScreen} />

    {/* Challenge Screens */}
      <Stack.Screen name={RouteNames.challenges} component={ChallengesScreen} />          
      <Stack.Screen name={RouteNames.viewChallenge} component={ViewChallengeScreen} />

    {/* Video Screens */}
      <Stack.Screen name={RouteNames.viewVideo} component={ViewVideoScreen} />

    {/* User Screens */}
      <Stack.Screen name={RouteNames.viewAllUserActivities} component={AllUserActivitiesScreen} />
      <Stack.Screen name={RouteNames.viewProfile} component={ViewProfileScreen} />
    </>
  );
}

const authScreens = () => {
  return (
    <>
      <Stack.Screen name={RouteNames.getStarted} component={GetStartedScreen} /> 
    </>
  );
}


const UserScreens = () => {
  return (
    <>
    {/* On-boarding Screens */}
      <Stack.Screen name={RouteNames.pickUserInterests} component={MainTabNavigator} />

    {/* Challenge Screens */}
      <Stack.Screen name={RouteNames.createChallenge} component={CreateChallengeScreen} />

    {/* Video Screens */}
      <Stack.Screen name={RouteNames.addVideo} component={AddVideoScreen} />

    {/* User Screens */}
      <Stack.Screen name={RouteNames.createProfile} component={CreateProfileScreen} />    
      <Stack.Screen name={RouteNames.userSettings} component={UserSettingsScreen} />
    </>
  );
}
