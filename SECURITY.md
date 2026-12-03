# Security

## Reporting a vulnerability

Please report it in private, not in a public issue:
[open a private report](https://github.com/kotarokikuchi/brainstorm/security/advisories/new)
(the "Report a vulnerability" button of the Security tab).

Say what you found, the version or commit, and the steps to reproduce it. A proof of concept helps.
You will get an answer in that same report, and credit in the fix if you want it.

Fixes go into the latest release only; older versions are not patched.

## What Brainstorm protects, and what it does not

Brainstorm is made to run on your own machine, for one person. Knowing its limits helps to tell a
vulnerability from the way it is meant to work.

**Without a login (the default).** The app listens on `127.0.0.1` only and refuses to start on a
network address unless you explicitly allow it. Other sites open in your browser cannot read or change your data: requests with a
foreign `Host` or `Origin` are refused. Any program or account on the same machine, though, can
reach the port and has full access. If you share the machine, set a login.

**With a login** (`BRAINSTORM_USER` and `BRAINSTORM_PASSWORD`). Everything except the login page
needs a session. Ten wrong passwords in ten minutes lock the login for browsers that have never
logged in; a browser that has logged in before keeps a count of its own, so somebody else's wrong
passwords do not keep you out.

**The connection is plain HTTP.** From another machine, use an SSH tunnel; do not publish the port.

**Data on disk.** Documents, attachments, the LLM keys and the storage secret are in the data
folder, not encrypted. The app keeps that folder and the database readable by their owner only.
Whoever can read your files as you, or as root, can read them.

**Keys.** The API never returns a key or a secret, only its last characters. A key is sent only to
the place it was saved for: changing the address of a provider, or the endpoint or the bucket of
the backup, asks for the key again. Plain `http://` addresses are accepted only for this machine or a private
network.

**Backups are not encrypted by the app.** The archive sent to the bucket holds every document and
attachment (never the keys, the sessions or the password). Keep the bucket private, and turn on
the encryption your storage provider offers.

**The LLM assistant.** What a model answers is treated as untrusted: it is cleaned of hidden
characters or rebuilt field by field before it reaches a document. The text you send does go to
the provider you chose.

## Out of scope

- Anything that needs an account on the same machine when the app runs without a login.
- Attacks by someone who already has your password, your session cookie or your data folder.
- Denial of service against an app that only you can reach.
