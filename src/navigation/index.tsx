

import React from 'react';
import { createAppContainer, createSwitchNavigator } from 'react-navigation';

import MainTabNavigator from './MainTabNavigator';

export default createAppContainer(createSwitchNavigator({
  // You could add another route here for authentication.
  // Read more at https://reactnavigation.org/docs/en/auth-flow.html
  Main: MainTabNavigator,
}));

// import { createAppContainer, createStackNavigator, createSwitchNavigator } from 'react-navigation';
// import { RouteNames } from './routes';
// import { AppBottomTabNavigator } from './mainNavigation';

// export const AuthStackNavigator = createStackNavigator({
//     // [RouteNames.login]: LoginScreen,
//     // [RouteNames.register]: RegisterScreen,
//     // [RouteNames.blank]: BlankScreen,
//     // [RouteNames.otpScreen]: OtpScreen,
//     // [RouteNames.resetPassword]: ResetPasswordScreen,
//     // [RouteNames.splash]: SplashScreen,
//   },
//   {
//     // initialRouteName: RouteNames.splash,
//     headerMode: 'none',
//   });

// export const HomeStack = createStackNavigator({
//      [RouteNames.tab]: AppBottomTabNavigator,
//     // [RouteNames.detailedArticle]: DetailedArticle,
//     // [RouteNames.profileScreen]: ProfileScreen,
//     // [RouteNames.profileEditScreen]: ProfileEditScreen,

//   },
//   {
//     // initialRouteName: RouteNames.tab,
//   });

// export default createAppContainer(createSwitchNavigator(
//   {
//     [RouteNames.app]: HomeStack,
//     [RouteNames.auth]: AuthStackNavigator,
//   },
//   {
//     initialRouteName: RouteNames.auth,
//   }));
