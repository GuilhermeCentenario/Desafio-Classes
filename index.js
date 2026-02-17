class hero{
    constructor(heroName, heroAge, heroType){
        this.heroName = heroName
        this.heroAge = heroAge
        this.heroType = heroType
    }
    write(){
        if(this.heroType == "mago"){
            console.log(`O tipo ${this.heroType} atacou usando magia`)
        }else if(this.heroType == "guerreiro"){
            console.log(`O tipo ${this.heroType} atacou usando espada`)
        }else if(this.heroType == "monge"){
            console.log(`O tipo ${this.heroType} atacou usando artes marciais`)
        }else if(this.heroType == "ninja"){
            console.log(`O tipo ${this.heroType} atacou usando shuriken`)
        }
        
    }
}
let message = new hero("Frodo","20", "guerreiro")
message.write()