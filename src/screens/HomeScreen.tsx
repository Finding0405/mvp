import React from 'react';
import { RefreshControl, ScrollView, StyleSheet, View, Text } from 'react-native';
import { connect } from 'react-redux';

import { colors } from '@styles/theme';
import { AuthenticationService } from '@services/AuthenticationService';
import { ChallengeRepository } from '@repositories/Challenge';
import { ProfileRepository } from '@repositories/profile';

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

export class HomeScreen extends React.Component<IProps, IState> {

  public componentDidMount = async () => {
    await ChallengeRepository.getChallenges();
     await ProfileRepository.getMyProfile();
    // await ProfileRepository.createProfile();
  }

  public render() {
    console.log(" Redux auth token ", AuthenticationService.getAccessToken());
    return (
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
      >
          <View><Text>Home Screen</Text></View>
 
      </ScrollView>
    );
  }
}

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(HomeScreen);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundGray,
  },
});
