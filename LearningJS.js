const playerName = "Arfeen";
let playerHealth = 100;
let level = 5;
let coins = 50;
let isAlive = true;

const inventory = ["Sword", "Bow", "Health Potion", "Shield"];

const player = {
    name: playerName,
    health: playerHealth,
    level: level,
    coins: coins,
    isAlive: isAlive,
    inventory: inventory
};

console.log("=== Player Information ===");
console.log(`Name: ${player.name}`);
console.log(`Health: ${player.health}`);
console.log(`Level: ${player.level}`);
console.log(`Coins: ${player.coins}`);

console.log("=== Inventory ===");
console.log(player.inventory);

console.log("=== Battle Status ===");
let damage = 25;
player.health = player.health - damage;
console.log(`Player took ${damage} damage!`);
console.log(`Current Health: ${player.health}`);
console.log(`Continue?`);
console.log("Not Sure how to take Input");