import ImagePicker from "react-native-image-picker";
export const openImagePicker = () => {
  var options = {
    title: "Select Image",
    storageOptions: {
      skipBackup: true,
      path: "images",
    },
  };
  return new Promise((resolve, reject) => {
    ImagePicker.showImagePicker(options, (res) => {
      if (res.didCancel) {
        reject("Cancel");
      } else if (res.error) {
        reject(res.error);
      } else {
        let source = res;
        resolve(source);
      }
    });
  });
};
