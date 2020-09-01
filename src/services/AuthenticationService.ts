// import { IUserModel, IUserRole, IUserToken } from '@models/User';
import { IAuthHelper } from '@network/interfaces';
import { StoreProviderService } from './StoreProviderService';
import { ApiClient } from '@network/client';
// import { IUserRepository } from '@repositories/interfaces';
// import { UserRepository } from '@repositories/UserRepository';
// import { LocalStorage, StorageKeys } from '@utils/LocalStorage';


class AuthenticationService implements IAuthHelper {
  // private userRepository: IUserRepository;

  // constructor(userRepository: IUserRepository) {
  //   // this.userRepository = userRepository;
  // }

  constructor() {
    // this.userRepository = userRepository;
  }

  // public getUser = async (): Promise<IUserModel | null> => {
  //   const user = await LocalStorage.get<IUserModel>(StorageKeys.USER);
  //   return user;
  // };

  public getUser = async () => {
    // const user = await LocalStorage.get<IUserModel>(StorageKeys.USER);
    // return user;
  };

  // public getUserId = async (): Promise<number> => {
  //   const user = await this.getUser();
  //   if ( user ) {
  //     return user.id;
  //   }
  //   return 0;
  // };

  public getUserId = async () => {
    // const user = await this.getUser();
    // if ( user ) {
    //   return user.id;
    // }
    // return 0;
  };

  // public getAccessToken = async (): Promise<string> => {
  //   // const userToken = await this.getTokens();
  //   // return userToken ? userToken.authToken : '';
  // };
  public getAccessToken = (): string | undefined => {
    // const userToken = await this.getTokens();
    // return userToken ? userToken.authToken : '';
    const state = StoreProviderService.getStore().getState();
    console.log("Redux State ", state.auth.authToken);

    if(!state.auth.authToken) {
      return undefined;
    }
  
    return state.auth.authToken.token;
    // use getAccessToken Selector to retrieve access Token
  };

  public refreshTokens = async (): Promise<void> => {
    // StoreProviderService.getStore().dispatch(/* dispatch refresh token action */)
  };

}

// const authenticationService = new AuthenticationService(UserRepository);
const authenticationService = new AuthenticationService();
// ApiClient.setAuthHelper(authenticationService)
// .setAuthHelper(authenticationService);
export { authenticationService as AuthenticationService };
