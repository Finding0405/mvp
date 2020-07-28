import React from 'react';
import ConnectSelected from '@assets/img/connects_selected.svg';
import HomeSelected from '@assets/img/home_selected.svg';
import ContentSelected from '@assets/img/content_selected.svg';
import ConnectUnselected from '@assets/img/connects_unselected.svg';
import HomeUnselected from '@assets/img/home_unselected.svg';
import ContentUnselected from '@assets/img/content_unselected.svg';
import ChatUnselected from '@assets/img/chat_unselected.svg';
import ChatSelected from '@assets/img/chat_selected.svg';
import ForumSelected from '@assets/img/forum_selected.svg';
import ForumUnselected from '@assets/img/forum_unselected.svg';
import { RouteNames } from './routes';
import { theme } from '@styles/theme';
import IconWithBadge from '@components/IconWithBadge';
import MoreSelected from '@assets/img/more_selected.svg';
import MoreUnselected from '@assets/img/more_unselected.svg';

const ICON_SIZE = theme.viewport.width * 0.06;

export const getSelectedIcon = (tabName: string, alertCount: number) => {
  const props = {
      width: ICON_SIZE,
      height: ICON_SIZE,
      testID: `${tabName}-BottomNavIcon`,
      accessibilityLabel: `${tabName}-BottomNavIcon`,
  };

  switch (tabName) {
    case RouteNames.contentTab:
        return (
          <IconWithBadge
            badgeCount={alertCount}
            component={
              <ContentSelected {...props}  />
            }
          />
        );

    case RouteNames.connectsTab:
        return (
          <IconWithBadge
            badgeCount={alertCount}
            component={
              <ConnectSelected {...props}  />
            }
          />
        );
    case RouteNames.chatTab:
      return (
        <IconWithBadge
          badgeCount={alertCount}
          component={
            <ChatSelected {...props}/>
          }
        />
      );
    case RouteNames.moreTab:
      return (
        <IconWithBadge
          badgeCount={0}
          component={
            <MoreSelected {...props}  />
          }
        />
      );
    case RouteNames.homeTab:
    default:
      return (
        <IconWithBadge
          badgeCount={alertCount}
          component={
            <HomeSelected {...props}  />
          }
        />
      );
  }
};

export const getUnselectedIcon = (tabName: string, alertCount: number) => {
  const props = {
      width: ICON_SIZE,
      height: ICON_SIZE,
      testID: `${tabName}-BottomNavIcon`,
      accessibilityLabel: `${tabName}-BottomNavIcon`,
  };

  switch (tabName) {
    case RouteNames.contentTab:
      return (
          <IconWithBadge
            badgeCount={alertCount}
            component={
              <ContentUnselected {...props}  />
            }
          />
      );
    case RouteNames.connectsTab:
      return (
        <IconWithBadge
          badgeCount={alertCount}
          component={
            <ConnectUnselected {...props}  />
          }
        />
      );
    case RouteNames.chatTab:
      return (
        <IconWithBadge
          badgeCount={alertCount}
          component={
            <ChatUnselected {...props}/>
          }
        />
      );
    case RouteNames.moreTab:
      return (
        <IconWithBadge
          badgeCount={0}
          component={
            <MoreUnselected {...props} />
          }
        />
      );
    case RouteNames.homeTab:
    default:
      return (
        <IconWithBadge
          badgeCount={alertCount}
          component={
            <HomeUnselected {...props}  />
          }
        />
      );
  }
};
