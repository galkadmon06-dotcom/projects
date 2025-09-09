import { reportUnhandledError } from "rxjs/internal/util/reportUnhandledError";

export class Person extends Object{
  firstname:string='';
  last:string='';
  email:string='';
  password:string='';
  age:number=0;

  constructor(firstname:string, last:string, email:string, password:string, age:number){
    super();
    this.firstname=firstname;
    this.last=last;
    this.password=password;
    this.email=email;
    this.age=age;
  }

  override toString(): string {
    return `${this.firstname}, ${this.last}, ${this.password}, ${this.email}, ${this.age}`;
}

}