import React from 'react'
import Colors from '@constants/Colors';
import Icon from 'react-native-vector-icons/Ionicons';
import { View } from 'react-native';

interface IProps {
  name: string;
  focused: boolean | any;
}

export default class TabBarIcon extends React.Component<IProps>{
  render() {
    const { name, focused } = this.props
    return (
      <View style={{}}>
        <Icon
          name={name}
          size={26}
        />
      </View>
    )
  }
}
