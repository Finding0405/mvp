/**
 * @author Pooja Soni
 */

interface IMode {
  id: number;
  title: string;
  message: string;
  isSelected: boolean;
}

export const ChallengeModeModal: Array<IMode> = [
  {
    id: 1,
    title: "Public",
    message: "Any Rize user can join this challenge.",
    isSelected: false,
  },
  {
    id: 2,
    title: "Followers",
    message: "Only your Rize followers can join this challenge.",
    isSelected: false,
  },
  {
    id: 3,
    title: "Private",
    message: "Rize users must have a link to join this challenge.",
    isSelected: false,
  },
];
