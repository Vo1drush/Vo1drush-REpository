class Person {
    name: string;
    constructor(name: string) {
        this.name = name;
        }
        display(): void {
            console.log("Name: " + this.name);
        }      
}
class student extends Person {
    mark: number;
    constructor(name: string, mark: number) {
        super(name);
        this.mark = mark;
    }
    display(): void {
        super.display();
        console.log("Mark: " + this.mark);
    }
}
let s= new student("John", 85);
s.display();