import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { font } from '@styles/fonts/font';
import { colors } from '@styles/colors';

interface IProps {
  badgeCount: number;
  component: any;
}

export default class IconWithBadge extends React.Component<IProps> {
  public render() {
    const {badgeCount, component} = this.props;
    return (
      <View style={{marginVertical: 10, alignSelf: 'center'}}>
        {component}
        {badgeCount > 0 && (
          <View style={styles.container}>
            <Text style={styles.textStyle}>
              {(badgeCount > 99) ? '99+' : badgeCount}
            </Text>
          </View>
        )}
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    right: -6,
    top: -3,
    backgroundColor: 'red',
    borderRadius: 9,
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textStyle: {
    color: colors.white,
    fontSize: 10,
    fontWeight: 'bold',
    fontFamily: font.OpenSans,
  }
});
