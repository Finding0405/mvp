const reactNativeModuleName = 'react-navigation';
const {NavigationActions , StackActions} = (typeof navigator !== 'undefined' && navigator.product === 'ReactNative') ?
  // tslint:disable-next-line:no-var-requires
  require(reactNativeModuleName) : {NavigationActions: undefined , StackActions: undefined};
let _navigator: any;

export function setTopLevelNavigator(navigatorRef: any) {
  _navigator = navigatorRef;
}

export function navigate(routeName: string, params?: object) {
  if (NavigationActions === undefined) {
    return;
  }
  _navigator.dispatch(
    NavigationActions.navigate({
      routeName,
      params,
    }));
}

export function push(routeName: string, params: object) {
  if (StackActions === undefined) {
    return;
  }
  const pushAction = StackActions.push({
    routeName,
    params,
  });

  setTimeout(() => {
    _navigator.dispatch(pushAction);
  }, 200);
}

export function replace(routeName: string, params: object) {
  if (StackActions === undefined) {
    return;
  }
  const replaceAction = StackActions.replace({
    routeName,
    params,
  });

  setTimeout(() => {
    _navigator.dispatch(replaceAction);
  }, 200);
}

export function resetAndNavigate(index: number, routeName: string, params?: object) {
  if (StackActions === undefined || NavigationActions === undefined) {
    return;
  }
  const resetAction = StackActions.reset({
    index,
    actions: [NavigationActions.navigate({routeName, params})],
  });
  _navigator.dispatch(resetAction);
}

export function goBack() {
  if (StackActions === undefined) {
    return;
  }
  const popAction = StackActions.pop({
    n: 1,
  });

  _navigator.dispatch(popAction);
}
// add other navigation functions that you need and export them

export default {
  navigate,
  setTopLevelNavigator,
  push,
  resetAndNavigate,
  goBack,
  replace,
};
