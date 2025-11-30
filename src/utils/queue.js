class MessageQueue {
    constructor() {
        this.queue = [];
    }

    enqueue(message) {
        this.queue.push(message);
    }

    dequeue() {
        return this.queue.shift();
    }
}

module.exports = new MessageQueue();