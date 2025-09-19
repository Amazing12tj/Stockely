import { format, isToday, isYesterday, formatDistanceToNow } from "date-fns";

export const formatDate = (timestamp) => {
  if (timestamp) {
    const date = timestamp;

    if (isToday(date)) {
      return `${format(date, "p")}`;
    } else if (isYesterday(date)) {
      return `Yesterday, ${format(date, "p")}`;
    } else {
      return formatDistanceToNow(date, { addSuffix: true });
    }
  }
  return "";
};