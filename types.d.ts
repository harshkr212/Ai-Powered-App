import {Connection} from "mongoose";

declare global{
    // this will add a property mongoose to the global object, which will be used to store the connection to the database and the models
    var mongoose:{
        //connection is used to store the connection to the database, it can be null if the connection has not been established yet
        connection:Connection | null;
        //Promise<Connection> is used to indicate that the connection property can be a promise that resolves to a Connection object, or it can be null if the connection has not been established yet
        promise:Promise<Connection> | null;
    }
}
// this will allow us to import the mongoose property from the global object in other files and use it to access the connection and the models
export {};