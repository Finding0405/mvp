
//import { Icon } from 'expo';
//import Icon from 'react-native-vector-icons/Ionicons';
import Icon from 'react-native-vector-icons/FontAwesome';
import React from 'react';
import { createStackNavigator } from "react-navigation-stack";

import {createBottomTabNavigator} from 'react-navigation-tabs'; //'react-navigation';
import TabBarIcon from '@components/TabBarIcon';
import HomeScreen from '@screens/HomeScreen';
import ProfileScreen from '@screens/ProfileScreen';
import SearchScreen from '@screens/SearchScreen';
import ActivitiesScreen from '@screens/ActivitiesScreen';
import Colors from '@constants/Colors';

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
    <Icon   
      name="download"
      size={26}
      style={{ marginBottom: -3 }}
      color={focused ? Colors.tabIconSelected : Colors.tabIconDefault}
    />
  ),
};

const SearchStack = createStackNavigator(
  {
    Search: SearchScreen,
  },
  {
    headerMode: 'none',
  },
);

SearchStack.navigationOptions = {
  tabBarLabel: 'Search',
  tabBarIcon: ({focused}) => (
    <Icon   
      name="download"
      size={26}
      style={{ marginBottom: -3 }}
      color={focused ? Colors.tabIconSelected : Colors.tabIconDefault}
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
    <Icon
      name={'download'}
      size={26}
      style={{ marginBottom: -3 }}
      color={focused ? Colors.tabIconSelected : Colors.tabIconDefault}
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
    <Icon
      // Icon={Icon.Feather}
    //   focused={focused}
      name="download"
      size={26}
      style={{ marginBottom: -3 }}
      color={focused ? Colors.tabIconSelected : Colors.tabIconDefault}
    />
  ),
};

export default createBottomTabNavigator({
  HomeStack,
  SearchStack,
  ActivityStack,
  ProfileStack,
});
