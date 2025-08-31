# RemoteXcute Proof of Concept

This is my first POC.

This is a backdoor / defense evasion technique that I came up with.

Disclaimer: **I have absolutely no idea if it has been implemented before now.** This could be an entirely new technique, or it could be a centuries old technique.

## Ethics and Legality

Obviously consider ethics and legality. Please do not use this code for anything illegal. Additionally, this is provided AS-IS and without warranty.

This is just meant to be a fun POC.

## VirusTotal

(Release build of the client)

https://www.virustotal.com/gui/file/7315e278ffbb830260b0c40f1c15332c4ccd14d4e0efd17713a2d95d704d1fab?nocache=1

## Snippet

![Screenshot](snippet.png)

## Why would you do this?
    
- You want to avoid (or can't get) a Reverse Shell
- You want to avoid a Bind Shell
- You want to hide as service traffic
- Depending on implementation, you can hide the command sequence anywhere
- You want infrequent updates
- You don't want a defender to easily understand what is going on

## How it works

1. Assume you compromised a client and now you're ready to drop a payload to implement a backdoor
2. You set up a webserver. The webserver will tell the client when to update, as well as providing it a sequence of characters.
3. The client will request the webpage from the webserver, receiving the sequence of numbers and a good time to ask again for an update.
4. The client will parse the sequence by a delimiter. The first pair of characters corresponds to a command that the client is prepared to handle. The next sequence of characters is the data that the command will process.
    - To a normal spectator, this will just be a random string of characters
5. The client executes its provided command.

## Ideas for implementation

1. On the server, add a UID to each command. On the client, check if the UID of the new command matches the UID of the old command to avoid re-runs.
2. On the server, accept user-input to enter in commands. Validate the commands before moving on.
3. Add a command queue to the server. With each update, use the next command up in the queue.
4. Roll the characters by sequence or by time. As long as the method of getting the characters is the same on both the client and server, it should still work.
5. Use HTTPS to encrypt your webpages and hide from IDS/IPS.
6. Assign each device a UUID and create a command queue for that UUID. (Hide the UUID in the access URL.)
7. Encrypt the commands. They can probably pretty easily be brute-forced as-is.

## Limitations

1. No direct shell access. (You could still open one.)
2. For more complex C2 work, such as running commands for only specific machines, a lot of work has to be done from here.

## Side notes

Theoretically, you don't have to use a webserver as a C2. With this, as long as the client has the web address, you could even control the client with a single text file on a GitHub repo. Just push a new commit with a UID and command, and once the client checks and receives that, it runs it all the same.

Also, if you really really wanted to avoid detection with this, I'd be curious if starting a hidden edge instance then doing a [manual map injection](https://github.com/Zer0Mem0ry/ManualMap) of a DLL version of this client would bypass most configurations of sysmon.
