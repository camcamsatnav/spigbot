# SPIGBOT

A pretty useless bot that sits in a discord voice channel

### Usage

- Create a discord bot and get its token. Instructions can be found here: https://discordjs.guide/legacy/preparations/app-setup
- Create a `.env` file based on the `.env.example` file and fill in the required values.

```
docker build -t spigbot:latest -f Dockerfile .

docker run -d --restart unless-stopped --env-file .env --name spigbot spigbot:latest
```
