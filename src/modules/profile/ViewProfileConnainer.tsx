import { ScreenContainer } from "@components/containers";
import ViewProfileScreen from "@screens/ViewProfileScreen";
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

export class ViewProfileContainer extends React.Component<IProps, IState> {
  public render() {
    return (
      <ScreenContainer>
        <ViewProfileScreen />
      </ScreenContainer>
    );
  }
}

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(ViewProfileContainer);
