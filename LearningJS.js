const playerName = "Arfeen";
let playerHealth = 100;
let level = 5;
let coins = 50;
let isAlive = true;
let canFightBoss;

const inventory = ["Sword", "Bow", "Health Potion", "Shield"];

const player = {
    name: playerName,
    health: playerHealth,
    level: level,
    coins: coins,
    isAlive: isAlive,
    inventory: inventory
};

function print(a) {
    console.log(a);
}

function displayPlayerInfo(){
    print("=== Player Information ===");
    print(`Name: ${player.name}`);
    print(`Health: ${player.health}`);
    print(`Level: ${player.level}`);
    print(`Coins: ${player.coins}`);

    print("=== Inventory ===");
    print(player.inventory);
};

displayPlayerInfo();

print("=== Battle Status ===");
let damage = 25;
player.health = player.health - damage;
print(`Player took ${damage} damage!`);
print(`Current Health: ${player.health}`);

if (player.health <= 50) {
    print("Warning: Player health is low!");
    canFightBoss = false;
} else {
    print("Player is healthy enough to fight the boss.");
    canFightBoss = true;
}

if (canFightBoss === true){
    print(`Continue to Boss?`);
    print("Not Sure how to take Input");
};

