class EventEmitter {
    constructor(){
        this.events=new Map();
    }
    subscribe(eventName, callback) {
        if(!this.events.has(eventName)){
            this.events.set(eventName,[]);
        }
        this.events.get(eventName).push(callback);
        return {
            unsubscribe: () => {
                const callbacks=this.events.get(eventName);
                const index=callbacks.indexOf(callback);
                callbacks.splice(index,1);
                
            }
        };
    }
    emit(eventName, args = []) {
        if(!this.events.has(eventName)){
            return[];
        }
        return this.events.get(eventName).map(
            callback=>callback(...args)
        )
    }
}