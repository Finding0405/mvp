
//import { Icon } from 'expo';
import Icon from 'react-native-vector-icons/Ionicons';
//import Icon from 'react-native-vector-icons/FontAwesome';
import React from 'react';
import { createStackNavigator } from "react-navigation-stack";

import {createBottomTabNavigator} from 'react-navigation-tabs'; //'react-navigation';
import TabBarIcon from '@components/TabBarIcon';
import HomeScreen from '@screens/HomeScreen';
import ProfileScreen from '@screens/ProfileScreen';
import AddVideoScreen from '@screens/AddVideoScreen';
import ChallengesScreen from '@screens/ChallengesScreen';
import ActivitiesScreen from '@screens/ActivitiesScreen';
import Colors from '@constants/Colors';
import { colors } from '@styles/colors';
import { viewport } from '@styles/viewport';
const SCREEN_HEIGHT = viewport.height;
const HomeStack = createStackNavigator(
  {
    Home: HomeScreen,
  },
  {
    headerMode: 'none',
  },
);

HomeStack.navigationOptions = {
  tabBarLabel: 'Home',
  tabBarIcon: ({focused}) => ( 
    <TabBarIcon  
      name="home-outline"
      focused={focused}
    />
  ),
};

const ChallengesStack = createStackNavigator(
  {
    Search: ChallengesScreen,
  },
  {
    headerMode: 'none',
  },
);

ChallengesStack.navigationOptions = {
  tabBarLabel: 'Challenges',
  tabBarIcon: ({focused}) => (
    <TabBarIcon  
      name="podium-outline"
      focused={focused}
    />
  ),
};


const AddVideoStack = createStackNavigator(
  {
    Search: AddVideoScreen,
  },
  {
    headerMode: 'none',
  },
);

AddVideoStack.navigationOptions = {
  tabBarLabel: 'Add Video',
  tabBarIcon: ({focused}) => (
    <TabBarIcon  
      name="add-circle-outline"
      focused={focused}
    />
  ),
};

const ActivityStack = createStackNavigator(
  {
    MyActivity: ActivitiesScreen,
  },
  {
    headerMode: 'none',
  },
);

ActivityStack.navigationOptions = {
  tabBarLabel: 'Activity',
  tabBarIcon: ({focused}) => (
    <TabBarIcon
      name={'flash-outline'}
      focused={focused}
    />
  ),
};

const ProfileStack = createStackNavigator(
  {
    Profile: ProfileScreen,
  },
  {
    headerMode: 'none',
  },
);

ProfileStack.navigationOptions = {
  tabBarLabel: 'Profile',
  tabBarIcon: ({focused}) => (
    <TabBarIcon
      name="person-outline"
      focused={focused}
    />
  ),
};

const bottomTabNavigatorConfig = {
  tabBarOptions: {
    activeTintColor: Colors.tabIconSelected,
    inactiveTintColor: Colors.tabIconDefault,
   // safeAreaInset: {bottom: 'always', top: 'never'},
    style: {
      paddingTop: SCREEN_HEIGHT * 0.01,
      backgroundColor: colors.white,
      height: SCREEN_HEIGHT * 0.1,
      borderTopWidth: 1,
    },
    labelStyle: {
      paddingBottom: SCREEN_HEIGHT * 0.015,
      fontSize: 12,
      fontFamily: 'OpenSans-Semibold',
    },
  },
};

export default createBottomTabNavigator({
  HomeStack,
  ChallengesStack,
  AddVideoStack,
  ActivityStack,
  ProfileStack,
}, bottomTabNavigatorConfig);
