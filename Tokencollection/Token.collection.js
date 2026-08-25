import { JsonRpcProvider } from "ethers";
import { formatEther } from "ethers";

let provider = new JsonRpcProvider("https://ethereum-sepolia-rpc.publicnode.com");

async function getBalance() {
    let addresses = [
        "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045",
        "0xAb5801a7D398351b8bE11C439e05C5B3259aeC9B",
        "0x6B175474E89094C44Da98b954EedeAC495271d0F"
    ];
    class Token {
        constructor(address){
            this.address = address,
            this.balance = null
        }
        async fetchBalance(provider){
            this.balance = await provider.getBalance(this.address)
            let ETHER = formatEther(this.balance)
            let ETY = parseFloat(ETHER)
            this.balance = ETY 
        }
        showinfo(){
            console.log(this.address + " : " + this.balance)
        }
    }
    
    let TokenLists = []

    for(let array of addresses){
        let token = new Token(array)
        await token.fetchBalance(provider)
        TokenLists.push(token)
        console.log(TokenLists)
    }
    
    let maxadres = TokenLists.reduce((acc,curent)=>{
        return curent.balance > acc.balance ? curent : acc
    })
    console.log("Самый больший баланс: ")
    console.log(maxadres)

    let sumadres = TokenLists.reduce((acc,abb)=>{

       return acc + abb.balance
    },0)
    console.log("Сумма всех адресов ETH: "+sumadres)
    
    let sredadres = sumadres/TokenLists.length
    console.log("Среднее значение: "+sredadres)

    let maxsred = TokenLists.filter(a=>{
        return a.balance > sredadres
    })
    console.log("Адрес который выше среднего: ")
    console.log(maxsred)
}   

getBalance() 