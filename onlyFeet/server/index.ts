const server = await Bun.udpSocket({
  port: 8080,
  socket: {
    data(socket, buf, port, address) {
      const message = buf.toString()
      const clientId = `${address}:${port}`

      const [messageType, ...messageContents = message.split(':')]
      const content = contentParts.join(':')

      switch (messageType) {
        case 'REGISTER':
          handleClientRegister(address, port, content)
          break;

        case 'DATA':
          relayDataToSubscribers(data, address, port)
          break;
          
        case 'HEARTBEAT':
          updateClientHeartbeat(address, port)
          break;
      }
    }
    error(socket, error) {
    console.error("there was an error :", error)
  }
  }
})

console.log("server started on port 8080")
