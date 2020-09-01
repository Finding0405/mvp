export class Logger {
  public static log(...params: any[]) {
    // tslint:disable-next-line no-console
    console.log(params);
  }

  public static debug(...params: any[]) {
    // tslint:disable-next-line no-console
    console.debug(params);
  }

  public static info(...params: any[]) {
    // tslint:disable-next-line no-console
    console.info(params);
  }

  public static warn(...params: any[]) {
    // tslint:disable-next-line no-console
    console.warn(params);
  }

  public static error(...params: any[]) {
    // TODO (SKV - 24.06.2019): change this back to error?
    // tslint:disable-next-line no-console
    console.warn('%c ERROR: ', 'background:red;color:#fff', ...params);
  }
}
