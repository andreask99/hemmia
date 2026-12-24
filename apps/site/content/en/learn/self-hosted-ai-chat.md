---
title: Self-hosted AI chat for several people
metaTitle: Self-hosted AI chat with encrypted accounts per person
description: What a self-hosted AI chat for several people needs, and what encryption per person does and doesn't protect: admins, backups, lost disks, live messages.
nav: learn
order: 240
---

# Self-hosted AI chat for several people

A self-hosted AI chat runs on your own computer, and everyone signs in to it with their own account. The point to check first is who can read the chats: in many self-hosted programs, whoever runs the server can open the database. Hemmia encrypts each person's chats with a key from their own passphrase, so the admin can't read them there.

## What encryption per person protects

| Situation | Are the stored chats protected? |
| --- | --- |
| Another family member signs in with their own account | Yes |
| The admin looks into the settings or the database | Yes, the content is encrypted |
| The computer or its disk is stolen | Yes, without the passphrase the content can't be read |
| Someone gets a copy of the backup | Yes, the same as for the disk |
| Someone fully controls the computer **while** you are chatting | No. The hub has to decrypt a message to answer it |
| You choose a cloud model | The provider gets that chat, because it writes the answer |
| Your passphrase is weak or known to others | No |

Some things are not secret from the admin: which accounts and devices exist, and when they were last used. The family shopping list is shared by everyone, so it is encrypted with a family key on the hub and not with a personal passphrase. [All the details](/privacy/).

**The price of this:** if someone forgets their passphrase and loses their recovery code, nobody can bring the chats back.

## What to check in any self-hosted AI chat

- **Accounts:** does each person have their own, or do they share one?
- **Reading along:** can the admin open other people's chats?
- **Access from outside:** do you have to open a port on your router? Better not.
- **Phones:** is there an app, or a web page that works well on a phone?
- **Backups:** is there a tested way to restore them?
- **Updates:** who installs them, and how do you hear about them?
- **Source code:** can others check how it works?

## How Hemmia does it

- An account per person, invited by QR code; teen accounts with limits.
- Local models through Ollama or LM Studio, cloud models with your own key.
- Phones connect through [Hemmia Connect or Tailscale](/guides/remote/), with no open port.
- An iPhone app, and [any browser](/guides/browser/) for everything else.
- [Backups with a restore guide](/guides/backup/), and a message when a new version is out.
- [Source code](https://github.com/andreask99/hemmia) under the AGPL licence.

## Where it has limits

Hemmia is made for a household. It has no company sign-in, no groups or roles beyond admin, member and teen account, and no plug-in marketplace. If you need those, other self-hosted projects suit you better: see [Is Hemmia right for you?](/learn/is-hemmia-for-you/)

Next: [set it up with Docker](/guides/docker/) or [on a Mac](/guides/mac/).
