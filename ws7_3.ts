class Character{
    constructor(protected name:string, protected health:number, protected level:number){}
    takeDamage(damage:number){
        this.health -= damage;
    }
    attack(){

    }
    get detail(): string{
        return `${this.name}, Health: ${this.health}, Level: ${this.level}`;
    }
}
class Mage extends Character{
    constructor(name:string, health:number, level:number, private mana: number){
        super(name,health,level);
    }
    attack(): void{
        console.log(`${this.name}กำลังร่ายเวทมนตร์`)
    }
}
class Worrior extends Character{
    constructor(name:string,health:number,level:number,private stamina: number){
        super(name,health,level);
    }
    get detail():string{
        return `${this.detail},Stamina: ${this.stamina}`;
    }
}
const mage1 = new Mage("Banana",200,5,300);
console.log(mage1.detail);
mage1.takeDamage(20);
console.log(mage1.detail);

const Worrior1 = new Worrior("Coconut",150,8,500);
console.log(Worrior1.detail);
Worrior1.takeDamage(50);
console.log(Worrior1.detail);
Worrior1.attack();