import { Logger } from "./Logger";

export const validateMobileNumber = (mobileNumber: string): string => {
  return "";
};

/**
 * @author Pooja Soni
 * @param text used to check email
 */
export const validateEmail = (text) => {
  Logger.log(text);
  let reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  if (reg.test(text) === false) {
    console.log("Email is Not Correct");

    return false;
  } else {
    console.log("Email is Correct");
    return true;
  }
};
