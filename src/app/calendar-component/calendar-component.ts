import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {  ReactiveFormsModule } from '@angular/forms'
import { FormsModule } from '@angular/forms';




@Component({
  selector: 'app-calendar-component',
  imports: [CommonModule, ReactiveFormsModule, FormsModule, ],
  templateUrl: './calendar-component.html',
  styleUrl: './calendar-component.css'
})


export class CalendarComponent{



  //variables to display the months of the month in the HTML
  startingMonth = new Date();
  endingMonth = new Date();
  


  //array to display sun-sat in the HTML
  days_of_the_week: String[] = ['Sun','Mon','Tues','Wed','Thurs','Fri','Sat']

  //first day of this month and the next
  today = new Date();
  nextMonthStartingDay: Date = new Date();

  todayMonth = 0;
  nextMonth = 0;

  //variable to check if the date in the array is previous to todays date, and if it is, then 
  //make it grayed out
  strikethroughChecker:Date = new Date();

  month = new Date();

  //arrays that populate the first and the second month
  startingMonthDays: { key: number, value: Date | null}[] = [];
  endingMonthDays: { key: number, value: Date | null}[] = [];




  selectedDays: number[] = [];

  selectDayIndices: Set<Date> = new Set();
  selectedNextMonthIndices: Set<Date> = new Set();

  isDragging = false;
  clickStartDay: number | null = null;
  clickEndDay: number | null = null;


  
  ngOnInit() {
    this.generateDays();
  }


  generateDays() {

    // array for the first month
    this.startingMonthDays = Array.from({length: 42}, (_,i) => ({
      key: 0,
      value: null
    }));

    console.log(this.startingMonthDays.length)
    this.today.setDate(1);
    this.todayMonth = this.today.getMonth();
    var firstDay = 0;
    for (var i = 0; i < this.startingMonthDays.length; i++){
      if (i <= 7){
        if (i >= this.today.getDay() && (this.todayMonth == this.today.getMonth())){

          this.startingMonthDays[i] = {
            key: i+1-firstDay,
            value: new Date(this.today)
          };

          this.today.setDate(this.today.getDate() + 1); 
        }
        else{
            firstDay++;
      }
      }
      else if (this.todayMonth == this.today.getMonth()){
        this.startingMonthDays[i] = {
          key:i+1 - firstDay, 
          value: new Date(this.today)
        };
          this.today.setDate(this.today.getDate() + 1); 
      }

     }
     console.log(this.startingMonthDays)



    this.endingMonthDays = Array.from({length: 42}, (_,i) => ({
      key: 0,
      value: null
    }));


     //array for the second month
    this.endingMonth.setMonth(this.startingMonth.getMonth() + 1)

    this.nextMonthStartingDay.setMonth(this.todayMonth + 1);
    this.nextMonthStartingDay.setFullYear(this.endingMonth.getFullYear());
    this.nextMonthStartingDay.setDate(1);
    this.nextMonth = this.nextMonthStartingDay.getMonth();
    firstDay = 0;

    for (var i = 0; i < this.endingMonthDays.length; i++){

      if (i <7){
        if (i >= this.nextMonthStartingDay.getDay()){
          this.endingMonthDays[i] = {
            key: i+1 - firstDay,
            value: new Date(this.nextMonthStartingDay)
          };
          this.nextMonthStartingDay.setDate(this.nextMonthStartingDay.getDate() + 1); 
        }
        else{
          firstDay++;
      }
      }
      else if (this.nextMonth == this.nextMonthStartingDay.getMonth()){
        this.endingMonthDays[i] = {
          key: i +1 - firstDay,
          value: new Date(this.nextMonthStartingDay)
        };
          this.nextMonthStartingDay.setDate(this.nextMonthStartingDay.getDate() + 1); 
      }
     }
          console.log(this.endingMonthDays)
  }



  
  isClicked:boolean = false;
  startDate = new Date();
  //need to set the date 
  //need to recognize the month of the month being selected
  //im going to assume that this is for only for the current month and add that logic later
  clicked = false








  onStartDayClick(event: Event){

    this.isClicked = true;

    var target = event.target as HTMLElement;
    console.log(target.classList);
    

    this.startDate.setDate(parseInt(target.innerHTML))
    this.startDate.setMonth(parseInt(target.classList[1]))
    this.startDate.setFullYear(parseInt(target.classList[2]))

    this.selectDayIndices.add(new Date(this.startDate));

    console.log(this.selectDayIndices)
    this.updateSet()

  }

  updateSet(){
    const values = Array.from(this.selectDayIndices)

    const minDate = new Date(Math.min(...values.map(x => x.getTime())))
    const maxDate = new Date(Math.max(...values.map(x=> x.getTime())))
    console.log("minimum Date: " + minDate);
    console.log("maximum Date: " + maxDate);

  }

  // onStartDayClick(event:Event): void{
  //   var target = event.target as HTMLElement;

  //   console.log("event Target: " + target.innerHTML)
  //   // this.clickStartDay = day;
  //   // console.log(day);
  //   // this.updateSelection();
  // }
  // onEndDayClick(day: number){
  //   this.clickEndDay = day;
  //   this.updateSelection();
  // }


  // onDayMouseEnter(day: number) {
  //   if (this.isDragging) {
  //     this.dragEndDay = day;
  //     this.updateSelection();
  //   }
  // }



  // updateSelection() {
  //   if (this.clickStartDay !== null && this.clickEndDay !== null) {
  //     const start = Math.min(this.clickStartDay, this.clickEndDay);
  //     const end = Math.max(this.clickStartDay, this.clickEndDay);

  //     this.selectDayIndices = new Set();
  //     for (let d = start; d <= end; d++) {
  //       if ((this.startingMonthDays[d] != null)|| (this.endingMonthDays[d] != null)){
  //         this.selectDayIndices.add(d);
  //       }
  //     }
  //   }

  // }

  }

