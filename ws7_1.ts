class Staff{
    private name: string;
    private salary: number;
    constructor(n: string, s:number){
        this.name = n;
        this.salary = s;
    }
    getDetail():string{
        return `Name: ${this.name}, Salary: ${this.salary}`;
    }
}
class Manager extends Staff{
    private department: string;
    constructor(n:string, s:number, d:string){
        super(n,s);
        this.department = d;
    }
    getDetail(): string {
        return `${super.getDetail()},Department: ${this.department}`;
    }
}
const staff1 = new Staff("Thanaphat",30000);
console.log(staff1.getDetail());
const manager1 = new Manager("วันเพ็ญ",50000,"IT");
console.log(manager1.getDetail());