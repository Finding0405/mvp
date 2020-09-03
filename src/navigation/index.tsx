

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
import GetStartedWithRIZEModal from '@modals/GetStartedWithRIZEModal';
import UploadVideoScreen from '@screens/UploadVideoScreen';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const Stack = createStackNavigator();
// https://reactnavigation.org/docs/auth-flow


interface IProps {
  isUserSignedIn: boolean;
}

const AppContainer = (props: IProps) => {

  let { isUserSignedIn } = props;
  console.log("Navigation ", isUserSignedIn, isUserSignedIn);
  // isUserSignedIn = false;
  return (
  // <SafeAreaProvider>
    <NavigationContainer>
      {
        appScreens(isUserSignedIn)
      }
    </NavigationContainer>
  // </SafeAreaProvider>
  );
}

export default AppContainer

const appScreens = (isUserSignedIn: boolean) => {
  // const isSignedIn = false ;
  return (
    // <Stack.Navigator initialRouteName={RouteNames.uploadVideo}  screenOptions={{
    //                                                                 headerShown: false,
    //                                                             }}>
  <Stack.Navigator initialRouteName={RouteNames.app} >
     {/* <Stack.Navigator initialRouteName={RouteNames.getStarted} >  */}
    
      {commonScreens()}
      {
        isUserSignedIn ? 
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
//  <Stack.Screen name={RouteNames.getStarted} component={GetStartedScreen} options={{headerShown: false}}/> 
  return (
    <>
       <Stack.Screen name={RouteNames.getStarted} component={authComponent} options={{headerShown: false}}/> 
    </>
  );
}

const authComponent = () => {
  return (
    <Stack.Navigator  mode={'modal'} 
                      initialRouteName={'new'} 
                      headerMode={'none'}
                      
                      screenOptions={{
                        headerShown: false,
                        cardOverlayEnabled: true,
                        
                        cardStyle: {backgroundColor: 'transparent', opacity: 1}
                      }}>
      <Stack.Screen name={'new'} component={GetStartedScreen} /> 
    </Stack.Navigator>
  )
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
      <Stack.Screen name={RouteNames.uploadVideo} component={UploadVideoScreen} />
     

    {/* User Screens */}
      <Stack.Screen name={RouteNames.createProfile} component={CreateProfileScreen} />    
      <Stack.Screen name={RouteNames.userSettings} component={UserSettingsScreen} />
    </>
  );
}
