// --==-- Toolkit  --==-- //

 

const Readline = require('readline')
const Settings = {
    Menu:"\x1b[2J\x1b[0;0f\x1b[36m \r [1] 🌐 ??? \n [2] 🔑 Gerador de senha \n [3] ✉️ Criptografia simples \n \x1b[0m",
    Encryption:"\x1b[2J\x1b[0f\x1b[36m Insira o texto a ser criptografado.\x1b[0m \n"
}
const rl = Readline.createInterface({
    input:process.stdin,
    output:process.stdout
})
 
function EncryptionGenerator(Text){
    rl.close()
    return `\x1b[32m${btoa(Text)}\x1b[0m`
}

function PasswordGenerator(){
    let Password = "\x1b[36m Password ->\x1b[32m "
    let RandomASCII
    let Cache = {}
    let ASCII = [
        {number: 48, quantity: 10},
        {number: 65, quantity: 25},
        {number: 97, quantity: 25},
    ]

    for (i=0;i<16;i++){
        RandomASCII = ASCII[Math.floor( Math.random() * 3 )]
        Password = Password + String.fromCharCode(RandomASCII.number + (Math.floor(Math.random() * RandomASCII.quantity ))  )
        
    }

    Password = Password + "\x1b[0m"
    

    rl.close()
    return Password
}

rl.question(Settings.Menu,(choice)=>{ 
    
    switch (choice){
        case '1':
            rl.close()
            break
        case '2': return console.log(`\x1b[2J\x1b[0;0f*${PasswordGenerator()}`)
        case '3': rl.question(Settings.Encryption,(res)=>{ return console.log(EncryptionGenerator(res)) })
        default:
            break
    }

 
 
})
