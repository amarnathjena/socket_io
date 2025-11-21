# socket_io
This example for using socket.io application for broadcasting message and receiving

The first commit is working while running the socket io server via express server. There is no need to run socket io server via express if using separate server for static html file to render at browser. But as we are using same server for both broadcasting and rendering the html file at browser so we are running the socket io via express.

Step 1: Run the express server
Step 2: Open the html file from the required browsers(which being used to send the message and receive the broadcasted message which coming from server)

While opening the HTML at browser 1 and browser 2 and so on... then they can send messages separately to socket io server and the socket server is again emitting those messages to the connected browsers(broadcasting of messages).