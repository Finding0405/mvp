import Share from "react-native-share";

/**
 * for more information about props
 * https://react-native-community.github.io/react-native-share/docs/share-open
 *
 * @author Pooja Soni
 *
 */
interface IOptions {
  title: string;
  message: string;
  url: string;
  type?: string;
  subject?: string;
  email?: string;
  recipient?: string;
  excludedActivityTypes?: string;
  failOnCancel?: string;
  showAppsToView?: boolean;
  filename?: string;
  saveToFiles?: boolean;
  filenames?: Array<string>;
  activityItemSources?: Array<any>;
}
interface ISingleShare {
  title: string;
  message: string;
  url: string;
  social: Share.Social.WHATSAPP;
  whatsAppNumber: string;
  filename: string;
}

export const openShareModal = (options: IOptions) => {
  Share.open(options)
    .then((res) => {
      console.log(res);
    })
    .catch((err) => {
      err && console.log(err);
    });
};

export const openSingleShareModal = (options: ISingleShare) => {
  Share.shareSingle(options)
    .then((res) => {
      console.log(res);
    })
    .catch((err) => {
      err && console.log(err);
    });
};
