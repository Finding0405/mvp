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

export class CreateChallengeScreen extends React.Component<IProps, IState> {

  public render() {
    return (
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
      >
          <View><Text>CreateChallenges Screen</Text></View>
 
      </ScrollView>
    );
  }
}

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(CreateChallengeScreen);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.backgroundGray,
  },
});
