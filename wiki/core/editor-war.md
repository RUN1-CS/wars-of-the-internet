---
title: Editor War
category: Tooling & OS
factions: vi/Vim/Neovim vs. Emacs
related: [unix-wars]
---

# Editor War

The **Editor War** is the perennial rivalry between modal editors (**vi**, **Vim**, **Neovim**) and extensible Lisp environments (**Emacs**). It is famous partly because it is mostly a joke, but it reflects real differences in user interfaces, customization models, and programming philosophy.

## Summary

- **vi / Vim / Neovim:** Modal editing, composable commands, fast keyboard navigation, and broad availability on remote servers.
- **Emacs:** A self-documenting Lisp runtime, deep extensibility, and integration with mail, terminals, documentation, and development tools.

## Before, War, and Outcome

```mermaid
flowchart LR
  E0["Before:<br/>vi and Emacs established separate editing traditions"]
  E1["War:<br/>modal, composable editing vs. extensible Lisp environments"]
  E2["Outcome:<br/>neither eliminated the other; both ideas spread"]
  E0 --> E1 --> E2
  E2 --> EA["Developer tooling"]
  E2 --> EB["IDE keybindings"]
  E2 --> EC["Plugins and extensibility"]
  E2 --> ED["Remote and server editing"]
```

## Why They Differ

Vi's modal design separates navigation and insertion. A user can issue short commands that compose into powerful editing operations, and the interface remains efficient without a mouse. Vim preserved vi's core behavior while adding scripting, plugins, better visuals, and a large ecosystem. Neovim later focused on asynchronous plugins, embedded Lua, and easier integration with modern tooling.

Emacs uses a different model: most behavior is implemented through Lisp, and users can modify or redefine it while the editor is running. Emacs can be configured as a lightweight editor or transformed into a complete work environment. Its learning curve is different from Vim's, but the result is highly personalized.

## The War as Culture

The rivalry became a recurring source of jokes, flame wars, and identity signaling. It was especially visible on Unix systems, where vi was commonly available and Emacs was often an optional package. The debate also exposed a broader tension between simple, portable tools and deeply integrated environments.

In practice, many developers use both, use a Vim keybinding mode inside another editor, or choose VS Code, JetBrains products, and other tools. The "war" therefore continues as a set of ideas: modal versus modeless editing, composability versus integration, and configuration through a domain-specific language versus configuration through an editor's built-in interface.

## Outcomes

Neither editor eliminated the other. Vim became ubiquitous and influenced later editors, while Emacs remained a durable platform for Lisp-oriented workflows. Modern editor ecosystems borrowed both traditions: Vim keybindings became widely available, Emacs-style extensibility became a model for plugin APIs, and language servers made editor choice less tied to a specific language's tooling.

## Related

- [[unix-wars]]
- [[framework-wars]]
- [[index|Back to Wiki Index]]
