import React from 'react'
import Colors from '@constants/Colors';
import Icon from 'react-native-vector-icons/Ionicons';

interface IProps {
  name: string;
  focused: boolean | any;
}

export default class TabBarIcon extends React.Component<IProps>{
  render() {
    const { name, focused } = this.props
    return (
      <Icon
        name={name}
        size={26}
        style={{ marginBottom: -3 }}
        color={focused ? Colors.tabIconSelected : Colors.tabIconDefault}
      />
    )
  }
}
