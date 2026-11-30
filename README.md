<h1 align="center">
  <img src="/public/who.png" width="auto" height="48"/>
  <br>
  Who Contacts
</h1>
<p align="center">CardDAV web UI</p>

---

## Who is it about?
It's about your contacts! Self-hosted CalDAV / CardDAV servers are plenty (e.g. Baikal, Radicale etc.). Using DAVx5 they integrate wonderfully with mobile devices. Using clients like Thunderbird they are easy to manage. There is a reasonably modern and functional web UI for the CalDAV part, AgenDAV. But there simply is nothing for the CardDAV part. The only one that exists at all is InfCloud, its last update was over 10 years ago and I wasn't able to get it running properly. Which is why I made Who Contacts.

## Screenshots

<p align="center">
  <img src="/screenshots/light_who.png" alt="light" width="48%"/>
  <img src="/screenshots/dark_who.png" alt="dark" width="48%"/>
</p>

## Setup and installation

### Docker setup

You can simply use the following docker-compose.yml to spin up you know Who. It's stateless, just like AgendDAV no volumes or bind mounts needed.

```yaml
---
services:
  who_contacts:
    image: ghcr.io/h-quer/who_contacts:latest
    ports:
      - "8842:3000"
    environment:
      - CARDDAV_URL=https://sample.carddav.server.com    // adjust to your CardDAV server URL
      - COLOR_SCHEME=system                              // system, light, dark
      - NODE_ENV=production
    restart: unless-stopped
```
Once it's set, simply pull and start the image:
```
docker compose up -d
```

Who Contacts will now be available to tell you who is in your contact list (8842 in the example above).


## Scope and roadmap

[Calino](https://github.com/Ivan-Malinovski/calino) is more mature and covers the use case of this project fully. This project will not be developed any further, I recommend using Calino instead.
That being said, Who Contacts stays fully functional without any known bugs, continued use is feasible as long as no new vCard standard needs to be adopted.
