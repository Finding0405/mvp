import { NavigationEventCallback, NavigationEventSubscription } from 'react-navigation';

export interface INavigation {
  getParam: (query: string) => any;
  navigate: (url: string, data?: object) => void;
  goBack: () => void;
  setParams: (param: any) => void;
  state: {
    key: string,
    params: { type: string, query: string },
    routeName: string,
  };
  push: (url: string, data?: {}) => void;
  dispatch: (StackAction: any) => void;
  isFocused: () => boolean;
  addListener: (
    eventName: 'willBlur' | 'willFocus' | 'didFocus' | 'didBlur',
    callback: NavigationEventCallback,
  ) => NavigationEventSubscription;
}
