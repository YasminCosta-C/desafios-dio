let nome = "Aeron";
let xp = 9000;
let nivel = "";

switch (true) {
    case xp < 1000:
        nivel = "Ferro";
        break;

    case xp < 2001:
        nivel = "Bronze";
        break;
    
    case xp < 5001:
        nivel = "Prata";
        break;

    case xp < 7001:
        nivel = "Ouro";
        break;

    case xp < 8001:
        nivel = "Platina";
        break;

    case xp < 9001:
        nivel = "Ascendente";
        break;
    
    case xp < 10001:
        nivel = "Imortal";
        break;

    default:
        nivel = "Radiante";
}

console.log(' O herói ' + nome + ' está no nível ' + nivel);