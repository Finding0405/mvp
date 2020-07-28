import { ProfileListActionButton } from '@styles/ProfileActions/profileListActionButton';
import { LANG_ENGLISH } from '@translations/index';
import { i18n } from '../../i18next';
import { messages } from '@modules/profile/messages';

export const getContainerStyles = (actionText: string) => {
  if (actionText === i18n.t(messages.meetingPending.key)) {
    return ``;
  } else {
    return ProfileListActionButton.buttonContainer;
  }
};

export const getTextStyles = (actionText: string) => {
  if (actionText === i18n.t(messages.meetingPending.key)) {
    return ProfileListActionButton.pendingButtonText;
  } else {
    return ProfileListActionButton.buttonText;
  }
};
