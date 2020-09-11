import { ScreenContainer } from "@components/containers";
import ViewChallengeScreen from "@screens/ViewChallengeScreen";
import React from "react";
import { connect } from "react-redux";

interface IProps {}
interface IState {}

export const mapStateToProps = (state: any) => {
  return {};
};

export const mapDispatchToProps = (dispatch: any) => {
  return {};
};

export class ViewChallengeContainer extends React.Component<IProps, IState> {
  public render() {
    return (
      <ScreenContainer>
        <ViewChallengeScreen />
      </ScreenContainer>
    );
  }
}

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(ViewChallengeContainer);
