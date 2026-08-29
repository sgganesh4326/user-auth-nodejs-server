import EventEmitter from "events";

const emitter = new EventEmitter();

emitter.on("userRegistered", (name) => {
    console.log(`${name} registered`);
});

console.log("Emitting event");
emitter.emit("userRegistered", "Ganesh");

