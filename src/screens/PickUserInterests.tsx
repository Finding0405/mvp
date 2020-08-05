import React from 'react';
import { RefreshControl, ScrollView, StyleSheet, View, Text } from 'react-native';
import { connect } from 'react-redux';

import { theme } from '@styles/theme';

interface IProps {
}
interface IState {
}

export const mapStateToProps = (state: any) => {
  return {
  };
};

export const mapDispatchToProps = (dispatch: any) => {
  return {
  };
};

export class PickUserInterests extends React.Component<IProps, IState> {

  public render() {
    return (
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
      >
          <View><Text>Pick User Interests</Text></View>
 
      </ScrollView>
    );
  }
}

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(PickUserInterests);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.backgroundGray,
  },
});
