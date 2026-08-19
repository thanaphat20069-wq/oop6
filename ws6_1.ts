class Employee{
    private _firstname: string;
    private _lastname: string;

    constructor(fname:string,lname:string){
        this._firstname = fname;
        this._lastname = lname;
    }

    get fullname():string{
        return `${this._firstname} ${this._lastname}`;
    }

    set fullname(name:string){
        const [fname,lname] = name.split('');
        this._firstname = fname;
        this._lastname = lname;
    }
}

const emp1 = new Employee("Thanaphat","Suwansiri");
console.log(emp1.fullname);
emp1.fullname ="หนอง","มน";
console.log(emp1.fullname);

const emp2 = new Employee("สงขลา","มาสิ");
console.log(emp2.fullname);