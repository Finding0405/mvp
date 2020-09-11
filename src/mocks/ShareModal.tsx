import { openShareModal } from "@utils/ShareUtil";

/**
 *
 * used to display more expand UI
 *
 * @author Pooja Soni
 */
interface IOptions {
  key: number;
  label: string;
  onPressHandler: () => void;
}
const optionShareClick = () => {
  openShareModal({
    title: "Report",
    message: "Test",
    url: "https://awesome.contents.com/",
  });
};

export const shareData: Array<IOptions> = [
  {
    key: 1,
    label: "Share",
    onPressHandler: optionShareClick,
  },
  {
    key: 2,
    label: "Report",
    onPressHandler: optionShareClick,
  },
];
