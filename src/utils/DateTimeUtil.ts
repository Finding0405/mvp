import moment from "moment";


export const getDateFormat = (date) => {
  return moment(date).format("MM/DD/YYYY HH:mm:ss");
  };

export const getTimestampToDate = (time)=>{
   return moment.utc(time).format("MM/DD/YYYY HH:mm:ss");
}

export const getDateDifference=(startdate, enddate)=> {
    //define moments for the startdate and enddate
    var startdateMoment = moment(startdate);
    var enddateMoment = moment(enddate);

    if (startdateMoment.isValid() === true && enddateMoment.isValid() === true) {
      //getting the difference in years
      var years = enddateMoment.diff(startdateMoment, 'years');

      //moment returns the total months between the two dates, subtracting the years
      var months = enddateMoment.diff(startdateMoment, 'months') - (years * 12);

      //to calculate the days, first get the previous month and then subtract it
      startdateMoment.add(years, 'years').add(months, 'months');
      var days = enddateMoment.diff(startdateMoment, 'days')
      console.log("Dayyssss>>>>>>"+days)
      var weeks = days / 7;
      var leftDays = days % 7;
      return {
        years: years,
        months: months,
        weeks:parseInt(weeks.toString()),
        days: leftDays
      };

    }
    else {
      return undefined;
    }

  }

  /**
   * to get time difference between current time to specify time
   * @param time 
   */
  export const getTimeDifference = (time) => {
    var timestampDiff = new Date(time).getTime() - new Date().getTime();
    var diff = new Date(timestampDiff);
    const hour = diff.getHours();
    const minutes = diff.getMinutes();
    var displayTime = hour + ":" + minutes
    return displayTime
    };