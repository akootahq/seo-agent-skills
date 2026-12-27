# The OpenAI edition

What the OpenAI plugin directory takes, built by `scripts/build-openai-zip.mjs`:

```
node scripts/build-openai-zip.mjs
```

It writes `dist/an10-seo-skills-<version>.zip`, which is uploaded by hand at the
plugin portal under **Upload new version**.

## Why it is built and not pushed

The Claude directory reads this repository straight from the branch, through the
Claude GitHub App. OpenAI has no such connection: its portal takes an uploaded
ZIP, so nothing pushed here reaches it. A version shipped to Claude and a
version shipped to OpenAI only match because someone built this ZIP and uploaded
it.

The two cannot share one folder, because their rules contradict each other:

| | Claude directory | OpenAI |
|---|---|---|
| a separate MCP file | refused | required (`mcpServers` is a path) |
| servers inline in the manifest | required | refused |
| an image in the plugin folder | refused | an icon is required |

The repository is shaped for Claude, since that is the one read automatically.
The build adds what OpenAI needs: the servers move out to `.mcp.json`, and the
icon comes back from `assets/plugin-icon.png`, which sits outside every plugin
folder so Claude's policy check never sees it.

## mcp.json

`mcp.json` here is the servers and auth block, copied into the ZIP unchanged.

It is committed rather than generated because **an upload replaces every saved
auth setting in the portal**, and anything left out is recorded as "Removed". A
value that drifts from the live server signs connected users out. Keeping it in
the repository means it is reviewed like code, and a build without it fails
rather than shipping a ZIP that quietly drops the auth.

The values come from the server's own metadata, and can be checked against it:

```
curl https://app.agentnumber10.com/.well-known/oauth-authorization-server
curl https://app.agentnumber10.com/.well-known/oauth-protected-resource/mcp
```

## After uploading

A changed URL or auth becomes a staged MCP update: **Stage Update → Reconnect →
scan → Publish**. Publishing it makes everyone who connected through OAuth
connect again, so it is worth knowing before pressing it.

The scanner signs in as the reviewer account, whose access has to stay working
for future reviews.
