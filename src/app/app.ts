import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Person } from './person';
import { count } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected omergal:Person = new Person('omer', 'gal','mail.com','3212342', 12);
  public counter:number=0;

  public reset():void{
    this.counter=0;
  }

  public inc():void{
    this.counter++;
  }

  public dec():void{
    this.counter--;
  }
} 



