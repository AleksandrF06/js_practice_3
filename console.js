function Robot() {}
Robot.prototype.speak = function() {
    console.log("Beep boop");
};

const robby = new Robot();
robby.speak = function() {
    console.log("Hello, human!");
};

robby.speak(); // ??