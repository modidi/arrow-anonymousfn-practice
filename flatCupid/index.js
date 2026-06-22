function messageToUser(user, message){
    const messages = [];
    const sendMessage = () => {

    const messageData = {
        user: user,
        message: message
    };
    messages.push(messageData);
    return messageData;
};

return sendMessage();
}

console.log(messageToUser("Maureen", "Hello there!"));