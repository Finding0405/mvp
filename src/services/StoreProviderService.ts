import { Store } from 'redux';

let store: Store<any>;

class StoreProviderService {
  public init(configureStore: any) {
    store = configureStore();
  }

  public getStore(): Store<any> {
    return store;
  }
}

const storeProviderService = new StoreProviderService();
export { storeProviderService as StoreProviderService };
