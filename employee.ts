export{};
class Employee{
    constructor(public name: string){}
}

class Programmer extends Employee{
    constructor(name:string,public lang: string){
        super(name);
    }
}

class Manager extends Employee{
    constructor(name:string,public dept: string){
        super(name);
    }
}
const emp1 = new Employee("ธนภัทร");
console.log(emp1.name);
const Programmer1 = new Programmer("สำลี","typeScript");
console.log(Programmer1.name);
console.log(Programmer1.lang);
const manager1 = new Manager("อำนาจ","IT");
console.log(`${manager1.name}เป็นผู้จัดการแผนก ${manager1.dept}`);