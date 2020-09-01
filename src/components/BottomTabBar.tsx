import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { INavigation } from 'navigation';
import { getSelectedIcon, getUnselectedIcon } from '@navigation/BottomNavigationIcon';
import { colors } from '@styles/colors';
import { viewport } from '@styles/viewport';
// import { getAlertCounts } from '@redux/notifications/selectors';
import { connect } from 'react-redux';
import NavigationService from '@navigation/NavigationService';
import { bottomTabs } from '@constants/shared';
import { LANG_ENGLISH } from '@translations/index';
import { translate } from '@utils/TranslationUtil';
import { messages } from '@constants/message';
import { compose } from 'redux';
import { withTranslation } from 'react-i18next';
import { mapDispatchToProps } from '@modules/articles/components/BookmarkArticleContainer';

interface IProps {
  navigation: INavigation;
  // alertCounts: any;
  // t: any;
}

export interface ITab {
  name: string;
  alertCount: number;
}

interface IState {
  tabs: ITab[];
  selectedIndex: number;
}

// export const mapStateToProps = (state: any) => {
//   return {
//     alertCounts: getAlertCounts(state),
//   };
// };

export default class BottomTabBar extends React.Component<IProps, IState> {
  public state = {
    tabs: bottomTabs,
    selectedIndex: this.props.navigation.state.index,
  };

  public tabSelected = (index: number, tabName: string) => {
    this.setState({selectedIndex: index});
    NavigationService.navigate(tabName);
  };
  public translate = (name: string) => {
    const {t} = this.props;
    switch (name) {
      case LANG_ENGLISH.HomeScreen.MOB_HOME_SCREEN_HEADER_TEXT:
        return translate(t, messages.home);
      case LANG_ENGLISH.ExploreTab.CONTENT:
        return translate(t, messages.content);
      case LANG_ENGLISH.ConnectsTab.HEADER_TEXT:
        return translate(t, messages.connects);
      case LANG_ENGLISH.ChatScreen.TAB_TEXT:
        return translate(t, messages.chat);
      case LANG_ENGLISH.MoreList.TAB_TEXT:
        return translate(t, messages.more);
      default:
        return name;
    }
  }

  public setIconBadgeCount = () => {
    const {tabs} = this.state;
    const {alertCounts} = this.props;
    const updatedSelected = tabs.map((tab) => {
      tab.alertCount = alertCounts[tab.name];
      return tab;
    });
    this.setState({tabs: updatedSelected});
  };

  public tabIcon = (icon: React.ReactElement, tab: ITab, index: number) => {
    const onPress = () => this.tabSelected(index, tab.name);
    return (
      <TouchableOpacity
        onPress={onPress}
        accessibilityLabel={`touch-tab-${tab.name}`}
        testID={`touch-tab-${tab.name}`}
        style={{flex: 0.2}}
      >
        {icon}
        <Text
          style={this.state.selectedIndex === index ? {...styles.label, color: colors.reddishOrange} : styles.label}
          accessibilityLabel={`tab-text-${tab.name}`}
          testID={`tab-text-${tab.name}`}
        >
          {this.translate(tab.name)}
        </Text>
      </TouchableOpacity>
    );
  };

  public componentDidMount(): void {
    // this will be call whenever user logs in and logout, without closing app
    this.setIconBadgeCount();
  }

  public tabIcons = () => {
    const {tabs, selectedIndex} = this.state;
    const tabIcons = tabs.map((tab: ITab, index: number) => {
      if ( selectedIndex === index ) {
        return this.tabIcon(getSelectedIcon(tab.name, tab.alertCount), tab, index);
      } else {
        return this.tabIcon(getUnselectedIcon(tab.name, tab.alertCount), tab, index);
      }
    });
    return tabIcons;
  };

  public componentDidUpdate(prevProps: Readonly<IProps>, prevState: Readonly<IState>, snapshot?: any): void {
    const {alertCounts, navigation} = this.props;
    if ( JSON.stringify(alertCounts) !== JSON.stringify(prevProps.alertCounts) ) {
      this.setIconBadgeCount();
    }
    // @ts-ignore
    const tabIndex = navigation.state.index;
    if ( this.state.selectedIndex !== tabIndex ) {
      this.setState({selectedIndex: tabIndex});
    }
  }

  public render() {
    return (
      <View style={styles.container}>
        <View style={styles.innerContainer}>
          {this.tabIcons()}
        </View>
      </View>
    );
  }
}

//export default compose(withTranslation(), connect(mapStateToProps, mapDispatchToProps))(BottomTabBar);

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    height: viewport.height * 0.1,
    borderTopWidth: 1,
  },
  innerContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  label: {
    paddingBottom: viewport.height * 0.015,
    fontSize: 11,
    fontFamily: 'OpenSans',//-Semibold',
    textAlign: 'center',
  },
});
