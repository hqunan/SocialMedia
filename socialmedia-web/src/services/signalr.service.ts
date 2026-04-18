import * as signalR from "@microsoft/signalr";

const connection = new signalR.HubConnectionBuilder()
    .withUrl("https://localhost:xxxx/notificationHub") // Thay port của bạn vào
    .withAutomaticReconnect()
    .build();

export const startConnection = async () => {
    try {
        await connection.start();
        console.log("SignalR Connected.");
    } catch (err) {
        console.log(err);
    }
};

export default connection;