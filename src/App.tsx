import React, {Component, Suspense} from 'react';
import {View, Text} from 'react-native';
import { LoadingStateComponent } from '@components/LoadingStateComponent';
import RootContainer from '@modules/root/RootContainer';
import { StoreProviderService } from '@services/StoreProviderService';
import { configureStore } from './Store';
import { Provider } from 'react-redux';

const appStore = () => {
  let store = StoreProviderService.getStore();
  if ( !store ) {
    StoreProviderService.init(configureStore);
    store = StoreProviderService.getStore();
  }
  return store;
};

const loader = () => {
  return (
    <View style={{alignItems: 'center', justifyContent: 'center'}}>
      <LoadingStateComponent />
    </View>
  );
};

export default class App extends Component{
  public render() {
    return (
      <Provider store={appStore()}>
        <Suspense fallback={loader()}>
          <View style={{flex: 1}}>
            {/* {
              <Text>abc</Text>
            } */}
            <RootContainer />
          </View>
        </Suspense>
      </Provider>
    );
  }
}
