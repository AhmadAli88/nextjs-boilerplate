import moment from "moment";

export function getTodayDate() {
  var today = moment().format().split("+")[0];
  return today;
}

export function getMondayOfCurrentWeek() {
  const today = new Date();
  const first = today.getDate() - today.getDay(2) + 1;
  const monday = new Date(today.setDate(first));
  const momentConvert = moment(monday).format().split("+")[0];
  return momentConvert;
}

export function getPreviousDate(date, interval) {
  const toDate = new Date(date);
  const fromDate = new Date(toDate);
  fromDate.setDate(fromDate.getDate() - interval);
  return fromDate;
}

export function getNextDate(date, interval) {
  const toDate = new Date(date);
  const fromDate = new Date(toDate);
  fromDate.setDate(fromDate.getDate() + interval);
  return fromDate;
}

export function monthOfYearAsString(monthIndex) {
  return [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ][monthIndex];
}

export function dayOfWeekAsString(dayIndex) {
  return ["Sun", "Mon", "Tue", "Wed", "Thur", "Fri", "Sat"][dayIndex];
}

export function getInitialName(name) {
  let initials;
  const nameSplit = name.split(" ");
  const nameLength = nameSplit.length;
  if (nameLength > 1) {
    initials =
      nameSplit[0].substring(0, 1) + nameSplit[nameLength - 1].substring(0, 1);
  } else if (nameLength === 1) {
    initials = nameSplit[0].substring(0, 1);
  } else return;
  return initials.toUpperCase();
}

export function createImageFromInitials(size, name, color) {
  if (name == null) return;
  name = getInitialName(name);
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  canvas.width = canvas.height = size;
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, size, size);
  context.fillStyle = `${color}50`;
  context.fillRect(0, 0, size, size);
  context.fillStyle = color;
  context.textBaseline = "middle";
  context.textAlign = "center";
  context.font = `${size / 2}px Roboto`;
  context.fillText(name, size / 2, size / 2);
  return canvas.toDataURL();
}

export function getRandomColor() {
  var letters = "0123456789ABCDEF";
  var color = "#";
  for (var i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

export function truncate(text, startChars, endChars, maxLength) {
  if (text && text.length > maxLength) {
    var start = text.substring(0, startChars);
    var end = text.substring(text.length - endChars, text.length);
    return start + " " + end;
  }
  return text;
}

export function dateDifference(createdDate) {
  var date1 = new Date(createdDate);
  var date2 = new Date();
  var diffDays = date2.getDate() - date1.getDate();
  if (diffDays < 0) {
    diffDays = diffDays * -1;
  }
  return diffDays;
}
